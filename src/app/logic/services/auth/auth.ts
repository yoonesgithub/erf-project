import { computed, inject, Injectable, signal } from '@angular/core';
import { RegisterDto, RegisterSuccessResponse } from '../../models/auth/api-auth-register.models';
import { Api } from '../global/api';
import { AuthResponseData, AuthSuccessResponse } from '../../models/auth/api-auth-global.models';
import {  tap } from 'rxjs';
import { LS_get, LS_remove, LS_set } from '../../utility/global/local-storage.utl';
import { LS_AUTH_KEY } from '../../constants/api/auth/api-auth.consts';
import { LoginOTPRequestCodeApiResponse, LoginOTPRequestCodeDTO, LoginOTPVerifyCodeDTO } from '../../models/auth/api-auth-login-otp.models';
import { Router } from '@angular/router';
import { DASHBOARD_ROUTER_BASE_PATH } from '../../constants/dashboard/dashboard-routes.consts';
import { LoginPasswordBody } from '../../models/auth/api-auth-login-password.models';
import { jwtDecode } from "jwt-decode";
import { AUTH_REGISTER_API_URL } from '../../constants/auth/auth-api.consts';
@Injectable({
  providedIn: 'root',
})
export class Auth {
  private api = inject(Api);
  private router = inject(Router);
    private saveAuth = (res: AuthSuccessResponse) => {
    this.router.navigate([`/${DASHBOARD_ROUTER_BASE_PATH}`]);
    this._setUserInLocalStorage(res.data);
  };
  $register = (body: RegisterDto) => this.api.$post<RegisterSuccessResponse>(AUTH_REGISTER_API_URL, body);
  // step 2 define service methods
  $loginOtpRequestCode = (body: LoginOTPRequestCodeDTO) => this.api.$post<LoginOTPRequestCodeApiResponse>('Auth/request-login-otp', body);

  $loginOtpVerifyCode = (body: LoginOTPVerifyCodeDTO) => this.api.$post<AuthSuccessResponse>('Auth/verify-login-otp', body).pipe(
    tap(data => this.saveAuth(data))
  )

  $loginPassword = (body: LoginPasswordBody) =>
    this.api.$post<AuthSuccessResponse>('Auth/login', body).pipe(
      tap(data => this.saveAuth(data))
    )

    // ===============================================================
      // loggedIn user action
    //================================================================
  private readonly _user = signal<AuthResponseData | null>(LS_get(LS_AUTH_KEY));

  // 2) خروجی read-only
  readonly loggedInUser = this._user.asReadonly();

  // اگر خواستید boolean های قبلی هم reactive شوند:
  readonly isUserLoggedIn = computed(() => this._user() != null);

  private _setUserInLocalStorage(user: AuthResponseData | null) {
    if (user) LS_set(LS_AUTH_KEY, user);
    else LS_remove(LS_AUTH_KEY);
    this._user.set(user); // <-- کلیدی‌ترین خط برای آپدیت UI
  }



  changeUserprofileUrl(url: string) {
    const current = this._user();
    if (!current) return;
    const next: AuthResponseData = {
      ...current,
      user: {
        ...current.user,
        imageProfileUrl: url
      }
    };

    this._setUserInLocalStorage(next);
  }

  changeUserprofileName(name_Family: string) {
    const current = this._user();
    if (!current) return;
    const next: AuthResponseData = {
      ...current,
      user: {
        ...current.user,
        name_Family
      }
    };

    this._setUserInLocalStorage(next);
  }
    // ===============================================================
      // loggedIn user action
    //================================================================


     // --------------------------------
  // check jwt
get isUserTokenValid(): boolean {
  return this._isUserLoggedIn && this._userAccessTokenIsNotExpired;
}

private get _isUserLoggedIn(): boolean {
  return this.loggedInUser != null;
}

private get _decodeAccessToken(): { exp?: number } | null {
  if (!this._isUserLoggedIn) return null;

  try {
    return jwtDecode<{ exp?: number }>(this.loggedInUser()!.accessToken);
  } catch {
    console.log(false);

    return null;
  }
}

private get _userAccessTokenIsNotExpired(): boolean {
  const decoded = this._decodeAccessToken;
  if (!decoded || !decoded?.exp) return false;

  // exp بر حسب ثانیه است
  const nowInSeconds = Math.floor(Date.now() / 1000);
  return nowInSeconds < decoded.exp;
}

}
