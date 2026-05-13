import { Component, signal } from '@angular/core';
import { InputOtpModule } from 'primeng/inputotp';

@Component({
  selector: 'app-forgot-password',
  imports: [InputOtpModule],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.scss',
})
export class ForgotPassword {

step = signal<1 | 2>(1);
  
  
}
