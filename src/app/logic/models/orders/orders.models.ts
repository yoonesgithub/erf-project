import { ApiResponseTemplate, PagedResponse } from "../api/api-global.models";

export type BuySingleOrderRequestBody = {
  T_L_Keyfiat_Neveshteh_Id: number,
  T_L_Zaman_Tahvil_Id: number,
  Onvan_Mohtava: string,
  Min_Kalameh_Dar_Mohtava: number,
  Max_Kalameh_Dar_Mohtava: number,
  Onvan_Kalamat_Kilidi: string,
  T_User_Website_Id: number,
  Tozihat: string,
  T_L_Noe_Mohtava_Id: number,
  Meta_Titel: string,
  Meta_Description: string,
  Onvan_Ya_Kalamat_Fari: string,
  T_L_Zaban_Id: number,
  File: File | null
};
// wallet
export type BuySingleOrderOnlineRequestBody = BuySingleOrderRequestBody & {BankId: number};

export type SingleOrderBuyOnlineApiResponseData = {
  transactionId: string;
  paymentUrl: string;
};

export type SingleOrderBuyOnlineApiResponse = ApiResponseTemplate<SingleOrderBuyOnlineApiResponseData>;


export type SefareshMaghaleItem = {
    id: string | number;
    package_Costum_Code: string,
    onvan_Mohtava: string,
    min_Kalameh_Dar_Mohtava: number,
    max_Kalameh_Dar_Mohtava: number,
    t_User_Website_Id: number,
    t_User_Website_Title: string,
    t_L_Zaman_Tahvil_Title: string,
    t_L_Zaman_Tahvil_Id: number,
}

export type ApiGetSefareshMaghaleItemResponse = PagedResponse<SefareshMaghaleItem>;
export type SefareshMaghaleSortValue = 'date' | 'title' | 'tedad_kalame' | 't_L_Zaman_Tahvil_Id' | 'mablagh' | null;
export type SefareshMaghaleSearchField = (keyof SefareshMaghaleItem);



// detail
 type SocialMedia = {
    socialName: string;
    socialLink: string;
};

 type WebsiteFullInfo = {
    iD_User_Website: number;
    name_Website: string;
    url_Websit: string;
    logo_Url: string;
    color_Code: string;
    tozihat: string;
    hozehFaliyatTitle: string;
    hozehTakhasosiTitle: string;
    zabanTitle: string;
    noeMoKhatabTitle: string;
    lahnNegareshTitle: string;
    radehSeniTitle: string;
    tahsilatTitle: string;
    jensiyatTitle: string;
    mokhatabSatheDaramadTitle: string;
    socialMedias: SocialMedia[];
};

export type SefareshMaghaleDetailData = {
    iD_Order: string | number;
    code_Mohtava: string | number;
    onvan_Mohtava: string;
    gheymat_Kol: number;
    min_Kalameh_Dar_Mohtava: number;
    max_Kalameh_Dar_Mohtava: number;
    kalameh_Kelidi: string;
    metatil: string;
    meta_Descreption: string;
    mohtava: string;
    url_File_Mohtava: string;
    websiteFullInfo: WebsiteFullInfo;
    onvan_Ya_Kalamat_Fari: string
    details_User: string,
    t_L_Zaman_Tahvil_Title: string,
    t_L_Zaman_Tahvil_Id: number
};

export type SefareshMaghaleDetailApiResponse = ApiResponseTemplate<SefareshMaghaleDetailData>;

