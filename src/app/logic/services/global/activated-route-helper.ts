import { computed, inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Data, Params, Router } from '@angular/router';

@Injectable()
export class ActivatedRouteHelper {

 private route = inject(ActivatedRoute);
 private router = inject(Router);
  private dataSignal = toSignal<Data>(
    this.route.data
  );

  private paramsSignal = toSignal<Params>(
    this.route.params,
  );

  private queryParamsSignal = toSignal<Params>(
    this.route.queryParams,
  );

  // ---------- Resolver ----------

  resolver = <T>(key: string) =>
    computed(() => this.dataSignal()![key] as T | undefined);

  resolverDataComputed = <T>(key: string) =>
    computed(() => {
      const value = this.dataSignal()![key];
      if (value === undefined) {
        throw new Error(`Resolver "${key}" not found in route data`);
      }
      return value as T;
    });

  // ---------- Params ----------

  param = (key: string) =>
    computed(() => this.paramsSignal()![key]);

  paramNumber = (key: string) =>
    computed(() => {
      const value = this.paramsSignal()![key];
      return value ? Number(value) : undefined;
    });

  requiredParam = (key: string) =>
    computed(() => {
      const value = this.paramsSignal()![key];
      if (!value) {
        throw new Error(`Route param "${key}" not found`);
      }
      return value;
    });

  // ---------- Query Params ----------

  queryParam = (key: string) =>
    computed(() => this.queryParamsSignal()![key]);

  queryParamNumber = (key: string) =>
    computed(() => {
      const value = this.queryParamsSignal()![key];
      return value ? Number(value) : undefined;
    });

  // --------- cleaning queryParams for better ux if user refresh page ----
  cleanQueryParams() {
    this.router.navigate([], {
      queryParams: { result: null },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }
}



