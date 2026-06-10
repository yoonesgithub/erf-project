import { Component, inject, signal } from '@angular/core';
import { FormControl, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputOtpModule } from 'primeng/inputotp';
import { LoginOTPRequestCodeForm, LoginOTPVerifyCodeForm } from '../../../../../logic/models/auth/api-auth-login-otp.models';
import { phoneNumberValidators } from '../../../../../logic/utility/global/validators';
import { Auth } from '../../../../../logic/services/auth/auth';

@Component({
  selector: 'app-login-otp',
  imports: [InputOtpModule, ReactiveFormsModule],
  templateUrl: './login-otp.html',
  styleUrl: './login-otp.scss',
})
export class LoginOTP {
  step = signal<1 | 2>(1);
  // step 4 :  define forms
  private fb = inject(NonNullableFormBuilder);
  formReq:LoginOTPRequestCodeForm = this.fb.group({
    phoneNumber: this.fb.control('', {validators: phoneNumberValidators})
  })
  formVer: LoginOTPVerifyCodeForm = this.fb.group({
    code: this.fb.control('', {validators: [Validators.required, Validators.minLength(5), ]})
  })
  get phoneNumber(): FormControl<string> {
    return this.formReq.controls.phoneNumber;
  }
  // ux
  reqLoading = signal<boolean>(false);
  verLoading = signal<boolean>(false);
  // api call
  private auth = inject(Auth);
  requestOtpCode() {
    const body = this.formReq.getRawValue();
    this.reqLoading.set(true);
    this.auth.$loginOtpRequestCode(body).subscribe({
      next: () => {
        this.step.set(2);
        this.reqLoading.set(false);
      },
      error: () => {
        this.reqLoading.set(false);
      }
    })
  }
  verifyOtpCode() {
    this.verLoading.set(true);
    const body = {
      ...this.formReq.getRawValue(),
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
