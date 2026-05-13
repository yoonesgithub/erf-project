import { FormControl, FormGroup } from '@angular/forms';
import { ApiResponseTemplate } from '../api/api-global.models';
import { AuthUserData } from './api-auth-global.models';
export interface RegisterDto {
  name_Family: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}
export type RegisterForm = FormGroup<{
  name_Family: FormControl<string>;
  email: FormControl<string>;
  phone: FormControl<string>;
  password: FormControl<string>;
  confirmPassword: FormControl<string>;
}>;

export type RegisterSuccessResponse = ApiResponseTemplate<AuthUserData>
