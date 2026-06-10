import { Component, inject, signal } from '@angular/core';
import { CheckboxModule } from 'primeng/checkbox';
import { RouterLink } from "@angular/router";
import { AUTH_ROUTER_BASE_PATH, AUTH_ROUTER_FORGOT_PASSWORD_PATH, AUTH_ROUTER_LOGINOTP_PATH, AUTH_ROUTER_REGISTER_PATH,  } from '../../../../../logic/constants/auth/auth-router.conts';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginPasswordForm } from '../../../../../logic/models/auth/api-auth-login-password.models';
import { passwordValidators, phoneNumberValidators } from '../../../../../logic/utility/global/validators';
import { Auth } from '../../../../../logic/services/auth/auth';

@Component({
  selector: 'app-login',
  imports: [
    CheckboxModule,
    RouterLink,
    ReactiveFormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  registerRoute: string[] = [`/${AUTH_ROUTER_BASE_PATH}`, AUTH_ROUTER_REGISTER_PATH];
  forgotPassword: string[] = [`/${AUTH_ROUTER_BASE_PATH}`, AUTH_ROUTER_FORGOT_PASSWORD_PATH];
  loginOtp: string[] = [`/${AUTH_ROUTER_BASE_PATH}`, AUTH_ROUTER_LOGINOTP_PATH];
  private auth = inject(Auth);
  private fb = inject(NonNullableFormBuilder);
  form: LoginPasswordForm = this.fb.group({
    phoneOrEmail: this.fb.control<string>('', {validators: phoneNumberValidators}),
    password: this.fb.control<string>('', {validators: passwordValidators})
  })

  loading = signal<boolean>(false);
  login() {
    // loading true
    this.loading.set(true);
    // req
    const body = this.form.getRawValue();
    this.auth.$loginPassword(body).subscribe({
      next:() => {
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
    })

  }


}
