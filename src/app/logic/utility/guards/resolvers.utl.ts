import { inject } from "@angular/core";
import { ActivatedRouteSnapshot, ResolveFn } from "@angular/router";
import { finalize, map, Observable } from "rxjs";
import { ResolverLoading } from "../../services/global/resolver-loading";

export function withResolverLoading<T>(
  name: string,
  source: (route: ActivatedRouteSnapshot) => Observable<{ data: T }>
): ResolveFn<T> {
  return (route) => {
    const loading = inject(ResolverLoading);
    loading.start(name);
    return source(route).pipe(
      map(res => res.data),
      finalize(() => loading.stop(name))
    );
  };
}
