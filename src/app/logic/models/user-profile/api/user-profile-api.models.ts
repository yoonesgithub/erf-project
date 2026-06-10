import { FormControl } from "@angular/forms";
import { ApiResponseTemplate } from "../../api/api-global.models";


export type ProfileData = {
  code_User: string;
  name_Family: string;
  date_Tavalod: string | null; // ISO Date string
  is_Giv_SMS: boolean;
  is_Giv_Email: boolean;
  phoneNumber: string;
  profileImageUrl: string | null;
  emaile: string;
}
export type ProfileResponse = ApiResponseTemplate<ProfileData>

export type EditProfileBody = {
  email: string;
  phoneNumber: string;
  tarikhTavalod: string;
  nameFamily: string;
  is_Giv_Email: boolean,
  is_Giv_SMS: boolean
}

export type EditProfileForm = {
  email: FormControl<string>;
  phoneNumber: FormControl<string>;
  tarikhTavalod: FormControl<string>;
  tarikhTavalodPersian: FormControl<string>;
  nameFamily: FormControl<string>;
  is_Giv_Email: FormControl<boolean>;
  is_Giv_SMS: FormControl<boolean>;
}

export type SetProfileImgBody = {
  file: File
}

export type SetProfileImgResponse = ApiResponseTemplate<string>
