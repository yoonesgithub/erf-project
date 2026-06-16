import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { AUTH_ROUTER_BASE_PATH, AUTH_ROUTER_LOGIN_PASSWORD_PATH,  } from '../../../../../logic/constants/auth/auth-router.conts';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RegisterForm } from '../../../../../logic/models/auth/api-auth-register.models';
import { passwordConfirmMatch, passwordValidators, phoneNumberValidators } from '../../../../../logic/utility/global/validators';
import { Auth } from '../../../../../logic/services/auth/auth';
import { DASHBOARD_ROUTER_BASE_PATH } from '../../../../../logic/constants/dashboard/dashboard-routes.consts';
import { LoginOTPRequestCodeDTO, LoginOTPVerifyCodeForm } from '../../../../../logic/models/auth/api-auth-login-otp.models';
import { InputOtpModule } from 'primeng/inputotp';

@Component({
  selector: 'app-register',
  imports: [RouterLink, ReactiveFormsModule, InputOtpModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})

export class Register {
  step = signal<1 | 2>(1);
  loginRoute: string[] = [`/${AUTH_ROUTER_BASE_PATH}`,AUTH_ROUTER_LOGIN_PASSWORD_PATH];
  private fb = inject(NonNullableFormBuilder);
  form: RegisterForm = this.fb.group(
    {
    name_Family: this.fb.control<string>('', {validators: [Validators.required]}),
    email: this.fb.control<string>('', {validators: [Validators.required, Validators.email]}),
    phone: this.fb.control<string>('', {validators: phoneNumberValidators}),
    password: this.fb.control<string>('', {validators: passwordValidators}),
    confirmPassword: this.fb.control<string>('', {validators: passwordValidators}),
  },
  {
    validators: [passwordConfirmMatch()]
  }
  )
  get phoneNumber() {
    return this.form.controls.phone;
  }

  verLoading = signal<boolean>(false);
  loading = signal<boolean>(false);
  private router = inject(Router);
  private auth = inject(Auth);
   formVer: LoginOTPVerifyCodeForm = this.fb.group({
      code: this.fb.control('', {validators: [Validators.required, Validators.minLength(5), ]})
  })
  register() {
    this.loading.set(true);
    this.auth.$register(this.form.getRawValue()).subscribe({
      next: () => {






        const body: LoginOTPRequestCodeDTO = {
          phoneNumber: this.phoneNumber.value
        }
        this.auth.$loginOtpRequestCode(body).subscribe({
          next: () => {
            this.loading.set(false);
            this.step.set(2);
          },
          error: () => {
            this.loading.set(false);
          }
        })









      },
      error: () => {
        this.loading.set(false);
      }
    })
  }
   verifyOtpCode() {
    
    this.verLoading.set(true);
    const body = {
      phoneNumber: this.phoneNumber.value,
      ...this.formVer.getRawValue()
    }
    this.auth.$loginOtpVerifyCode(body).subscribe({
      next: () => {
        this.verLoading.set(false);
      },
      error: () => {
        this.verLoading.set(false);
      }
    })
  }
}

