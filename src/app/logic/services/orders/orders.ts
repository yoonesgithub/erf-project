import { inject, Injectable } from '@angular/core';
import { Api } from '../global/api';
import { ORDER_BUY_API_URL, SEFARESH_MAGHALE_DETAIL_API_URL, SEFARESH_MAGHALE_LIST_API_URL } from '../../constants/orders/orders.const';
import { objectToFormData } from '../../utility/global/global.utl';
import { map } from 'rxjs';
import { ApiGetSefareshMaghaleItemResponse, BuySingleOrderOnlineRequestBody, SefareshMaghaleDetailApiResponse, SingleOrderBuyOnlineApiResponse } from '../../models/orders/orders.models';
import { getMethodQuery } from '../../models/api/api-global.models';

@Injectable({
  providedIn: 'root',
})
export class Orders {
  private api = inject(Api);
    $buy = (body: BuySingleOrderOnlineRequestBody) =>
      this.api.$post<SingleOrderBuyOnlineApiResponse>(
      ORDER_BUY_API_URL,
      objectToFormData(body))
      .pipe(map(res => res.data))


    $getList = (query: {pageNumber: number, pageSize: number}) =>
      this.api.$post<ApiGetSefareshMaghaleItemResponse>(SEFARESH_MAGHALE_LIST_API_URL, query)

    $detail = (id: string | number) => this.api.$get<SefareshMaghaleDetailApiResponse>(SEFARESH_MAGHALE_DETAIL_API_URL(id))
    .pipe(map(res => res.data))
}
