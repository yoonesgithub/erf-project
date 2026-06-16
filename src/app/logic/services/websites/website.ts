import { inject, Injectable } from '@angular/core';
import { Api } from '../global/api';
import { WEBSITES_CREATE_API_URL, WEBSITES_DETAIL_API_URL, WEBSITES_LIST_API_URL, WEBSITES_UPDATE_API_URL } from '../../constants/websites/websites-api.constants';
import { ApiGetWebsitesResponse, ApiWebsitesDetailResponse, CreateWebsiteBody, CreateWebsiteSuccessApiResponse, EditWebsiteSuccessApiResponse, UpdateWebsiteBody, WebsiteItem, WebsiteSearchField, WebsiteSortValue } from '../../models/websites/websites-api.models';
import _ from 'lodash';

import { map } from 'rxjs';
import { objectToFormData } from '../../utility/global/global.utl';
import { compeleteApiMediaUrl } from '../../utility/global/api.utl';
import { getMethodQuery, GlobalSortDir } from '../../models/api/api-global.models';

@Injectable({
  providedIn: 'root',
})
export class Website {
  private api = inject(Api);
  $getList = (query: getMethodQuery<WebsiteSortValue, GlobalSortDir, WebsiteSearchField>) =>
    this.api.$post<ApiGetWebsitesResponse>(WEBSITES_LIST_API_URL, query)

  $post = (body: CreateWebsiteBody) =>
    this.api.$post<CreateWebsiteSuccessApiResponse>(WEBSITES_CREATE_API_URL, objectToFormData(body))
    .pipe(map(res => res.data))

  $put = (body: UpdateWebsiteBody) =>
    this.api.$put<EditWebsiteSuccessApiResponse>(WEBSITES_UPDATE_API_URL(body.id), objectToFormData(_.omit(body, 'id')), false)
    .pipe(map(res => res.data))

  $detail = (id: string | number) => this.api.$get<ApiWebsitesDetailResponse>(WEBSITES_DETAIL_API_URL(id)).pipe(
    map(res => ({
      ...res,
      data: {
        ...res.data,
        logo_Url: compeleteApiMediaUrl(res.data.logo_Url)
      }
    }))
  )
}
