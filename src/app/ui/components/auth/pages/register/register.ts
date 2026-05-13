import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { AUTH_ROUTER_BASE_PATH, AUTH_ROUTER_LOGIN_PASSWORD_PATH,  } from '../../../../../logic/constants/auth/auth-router.conts';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RegisterForm } from '../../../../../logic/models/auth/api-auth-register.models';
import { passwordConfirmMatch, passwordValidators, phoneNumberValidators } from '../../../../../logic/utility/global/validators';
import { Auth } from '../../../../../logic/services/auth/auth';
import { DASHBOARD_ROUTER_BASE_PATH } from '../../../../../logic/constants/dashboard/dashboard-routes.consts';

@Component({
  selector: 'app-register',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})

export class Register {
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
  loading = signal<boolean>(false);
  private router = inject(Router);
  private auth = inject(Auth);
  register() {
    this.loading.set(true);
    this.auth.$register(this.form.getRawValue()).subscribe({
      next: () => this.router.navigate([`/${DASHBOARD_ROUTER_BASE_PATH}`]),
      complete: () => this.loading.set(false)
    })
  }

}

