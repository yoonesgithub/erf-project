import { inject, Injectable } from '@angular/core';
import { RegisterDto, RegisterSuccessResponse } from '../../models/auth/api-auth-register.models';
import { Api } from '../global/api';
import { AuthResponseData, AuthSuccessResponse } from '../../models/auth/api-auth-global.models';
import { map, pluck, tap } from 'rxjs';
import { LS_set } from '../../utility/global/local-storage.utl';
import { LS_AUTH_KEY } from '../../constants/api/auth/api-auth.consts';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private api = inject(Api);
  private saveAuth(data: AuthResponseData) {
     LS_set(
        LS_AUTH_KEY,
        data
      )
  }
  $register = (body: RegisterDto) => this.api.$post<RegisterSuccessResponse>('Auth/register', body)
}
