import { Component, signal } from '@angular/core';
import { InputOtpModule } from 'primeng/inputotp';

@Component({
  selector: 'app-login-otp',
  imports: [InputOtpModule],
  templateUrl: './login-otp.html',
  styleUrl: './login-otp.scss',
})
export class LoginOTP {
  step = signal<1 | 2>(1);

}
