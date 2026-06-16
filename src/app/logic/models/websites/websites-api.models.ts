import { FormControl, FormGroup } from "@angular/forms";
import { ApiResponseTemplate, PagedResponse } from "../api/api-global.models";

// get websites ============================================
export type WebsiteItem = {
  id: number;
  name_Website: string;
  url_Websit: string;
  logo_Url: string;
  color_Code: string;
}
export type ApiGetWebsitesResponse = PagedResponse<WebsiteItem>;

export type WebsiteSortValue = 'name_Website' | 'color_Code' | 'id' | '';

export type WebsiteSearchField = keyof WebsiteItem;
// ============================================

// edit websites ==============================================================
export type UpdateWebsiteBody = {
  id: number,
  Name_Website: string,
  Url_Websit: string,
  ImageFile: File | null,
  Color_Code: string,
  T_L_Hozeh_Faliyat_Id: number,
  T_L_Hozeh_Takhasosi_Id: number,
  T_L_Zaban_Id: number,
  T_L_Noe_MoKhatab_Id: number;
  T_L_Lahn_Negaresh_Id: number,
  T_L_Radeh_Seni_Id: number,
  T_L_Tahsilat_Id: number,
  T_L_Jensiyat_Id: number,
  T_L_Mokhatab_Sathe_Daramad_Id: number,
  Tozihat: string,
  SocialLinksJson: string
}
export type EditWebsiteSuccessApiResponse = ApiResponseTemplate<WebsiteItem>;
// ==============================================================

// create ===========================================
export type SocialLinkFormType = {
  id: number,
  account_social_url: string
}
export type CreateWebsiteBody = {
  Name_Website: string,
  Url_Websit: string,
  ImageFile: File | null,
  Color_Code: string,
  T_L_Hozeh_Faliyat_Id: number,
  T_L_Hozeh_Takhasosi_Id: number,
  T_L_Zaban_Id: number,
  T_L_Noe_MoKhatab_Id: number;
  T_L_Lahn_Negaresh_Id: number,
  T_L_Radeh_Seni_Id: number,
  T_L_Tahsilat_Id: number,
  T_L_Jensiyat_Id: number,
  T_L_Mokhatab_Sathe_Daramad_Id: number,
  Tozihat: string,
  SocialLinksJson: string // ?
}
export type CreateWebsiteSuccessApiResponse = ApiResponseTemplate<WebsiteItem>;
// website detail ===========================================
export type WebsiteDetailData = {
  id: number,
  name_Website: string;
  url_Websit: string;
  logo_Url: string;
  color_Code: string;
  t_L_Hozeh_Faliyat_Id: number;
  t_L_Hozeh_Takhasosi_Id: number;
  t_L_Noe_Mohtava_Id: number;
  t_L_Zaban_Id: number;
  t_L_Noe_MoKhatab_Id: number;
  t_L_Lahn_Negaresh_Id: number;
  t_L_Radeh_Seni_Id: number;
  t_L_Tahsilat_Id: number;
  t_L_Jensiyat_Id: number;
  t_L_Mokhatab_Sathe_Daramad_Id: number;
  tozihat: string;
  userCode: string;
  socialRequestDtos: SocialRequestDto[];
};
export type ApiWebsitesDetailResponse = ApiResponseTemplate<WebsiteDetailData>
//  ===========================================
// global =====================================
export type SocialRequestDto = {
  id: number;
  account_social_url: string;
};
export type SocialMediaFormGroup = FormGroup<{
  id: FormControl<number>,
  account_social_url: FormControl<string>,
}>
// form

export type createWebsiteFormModel = Omit<CreateWebsiteBody, 'SocialLinksJson'> & {SocialLinks:  SocialLinkFormType[]};
export type UpdateWebsiteFormModel = Omit<UpdateWebsiteBody, 'SocialLinksJson'> & {SocialLinks:  SocialLinkFormType[]};


