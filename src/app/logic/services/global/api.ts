import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import _ from 'lodash';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../../constants/global/global.consts';
@Injectable({
  providedIn: 'root'
})
export class Api {
  http = inject(HttpClient);
  private address: string = API_BASE_URL;
  private baseAddress: string = `${this.address}/`;

$get = <T>(address: string, options: any = {}): Observable<T> =>
  this.http.get<T>(
    `${this.baseAddress}${address}`,
    { ...(options as object), observe: 'body' as const } as any
  ) as Observable<T>;

$post = <T>(address: string, entity: any, options: any = {}): Observable<T> =>
  this.http.post<T>(
    `${this.baseAddress}${address}`,
    entity instanceof FormData ? entity : _.omit(entity, 'id'),
    { ...(options as object), observe: 'body' as const } as any
  ) as Observable<T>;

$put = <T>(address: string, entity: any, includeIdInUrl: boolean = true , options: any = {}): Observable<T> =>
{
  const finalPath: string = includeIdInUrl ?  `${this.baseAddress}${address}/${entity.id}` : `${this.baseAddress}${address}`
  return this.http.put<T>(
   finalPath,
    entity instanceof FormData ? entity : (includeIdInUrl ? _.omit(entity, 'id') : entity),
    { ...(options as object), observe: 'body' as const } as any
  ) as Observable<T>;
}
$delete = <T>(address: string, id: string | number, options: any = {}): Observable<T> =>
  this.http.delete<T>(
    `${this.baseAddress}${address}/${id}`,
    { ...(options as object), observe: 'body' as const } as any
  ) as Observable<T>;


  $completePath(address: string) {
    return `${this.baseAddress}${address}`
  }
}
