import { Component } from '@angular/core';
import { CheckboxModule } from 'primeng/checkbox';
import { RouterLink } from "@angular/router";
import { AUTH_ROUTER_BASE_PATH, AUTH_ROUTER_FORGOT_PASSWORD_PATH, AUTH_ROUTER_LOGINOTP_PATH, AUTH_ROUTER_REGISTER_PATH,  } from '../../../../../logic/constants/auth/auth-router.conts';

@Component({
  selector: 'app-login',
  imports: [CheckboxModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  registerRoute: string[] = [`/${AUTH_ROUTER_BASE_PATH}`, AUTH_ROUTER_REGISTER_PATH];
  forgotPassword: string[] = [`/${AUTH_ROUTER_BASE_PATH}`, AUTH_ROUTER_FORGOT_PASSWORD_PATH];
  loginOtp: string[] = [`/${AUTH_ROUTER_BASE_PATH}`, AUTH_ROUTER_LOGINOTP_PATH];
  
  
  
}
