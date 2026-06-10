import { ApiResponseTemplate } from "../api/api-global.models";

export type AuthSuccessResponse = ApiResponseTemplate<AuthResponseData>

export interface AuthResponseData {
  accessToken: string;
  refreshToken: string;
  accessTokenExpiry: string; // ISO date string
  user: AuthUserData;
}

export interface AuthUserData {
  userCode: string;
  email: string;
  phoneNumber: string;
  name_Family: string;
  isPhoneNumberConfirmed: boolean;
  isEmailConfirmed: boolean;
  roles: string[];
  imageProfileUrl: string
}
