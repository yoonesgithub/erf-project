import { ApiResponseBase } from "../api/api-global.models"
import { FormControl, FormGroup } from '@angular/forms';
// step 1 define types of dto's
export type LoginOTPRequestCodeDTO = {
  phoneNumber: string,
}
export type LoginOTPRequestCodeApiResponse = ApiResponseBase;

export type LoginOTPVerifyCodeDTO = { code: string } & LoginOTPRequestCodeDTO;
// step 3 define form models
export type LoginOTPRequestCodeForm = FormGroup<{
  phoneNumber: FormControl<string>
}>
export type LoginOTPVerifyCodeForm = FormGroup<{
  code: FormControl<string>
}>
