import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { AUTH_ROUTER_BASE_PATH, AUTH_ROUTER_LOGIN_PASSWORD_PATH,  } from '../../../../../logic/constants/auth/auth-router.conts';

@Component({
  selector: 'app-register',
  imports: [RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  loginRoute: string[] = [`/${AUTH_ROUTER_BASE_PATH}`,AUTH_ROUTER_LOGIN_PASSWORD_PATH];
}
