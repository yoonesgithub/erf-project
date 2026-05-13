import { AbstractControl, ValidationErrors, ValidatorFn, Validators } from "@angular/forms";
import { emailRegex, iranPhoneRegex } from "../../constants/global/regex.const";
export function phoneOrEmailValidator(): ValidatorFn {


  return (control: AbstractControl): ValidationErrors | null => {
    const v = (control.value ?? '').trim();

    if (!v) return { required: true };

    // موبایل ایران
    if (iranPhoneRegex.test(v)) {
      // طول دقیق 11
      if (v.length !== 11) return { phoneLength: true };
      return null;
    }

    // ایمیل
    if (emailRegex.test(v)) return null;

    // نه ایمیل نه موبایل معتبر
    return { emailOrPhone: true };
  };
}

export function onlyNumbersValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    const isValid = /^\d+(\.\d+)?$/.test(value);
    return isValid ? null : { onlyNumbers: true };
  };
}

export function phoneNumber(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    const startsWith09 = typeof value === 'string' && value.startsWith('09');
    return startsWith09 ? null : { startsWith09: true };
  };
}

export function IncludesNumber(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
  const value = control.value;
  const regex = /\d/;
  if(!value) {
    return null
  } else {
    return (regex.test(value)) ?  null : {doesntIncludeNumber: true}
  }
}
}
export function noWhitespaceValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;

      // بررسی اینکه آیا متن حاوی فاصله است
      const hasWhitespace = /\s/.test(value);

      return hasWhitespace ? { whitespace: true } : null;
  };
}
export function includeUppercase(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
  const value = control.value;
  const regex = /[A-Z]/;
  if(!value) {
    return null
  } else {
    return (regex.test(value)) ?  null : {doesntIncludeUppercase: true}
  }
}
}

export function includesSpecial(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
  const value = control.value;
  const regex = /[`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/;
  if(!value) {
    return null
  } else {
    return (regex.test(value)) ?  null : {doesntIncludeSpecial: true}
  }
}
}
export function englishOnlyValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;

      const isValid = /[^\x00-\x7F]+/.test(value);

      return !isValid ? null : { nonEnglish: true };
  };
}
export const passwordConfirmMatch = (
  passwordControlName: string = 'password',
  confirmPasswordControlName: string = 'confirmPassword'
): ValidatorFn => {
  return (control: AbstractControl): ValidationErrors | null => {
    const password = control.get(passwordControlName)?.value;
    const passwordConfirm = control.get(confirmPasswordControlName)?.value;
    return password === passwordConfirm ? null : { mismatch: true };
  };
};
export const verificationCodeValidators = [Validators.required, Validators.minLength(6), Validators.maxLength(6), onlyNumbersValidator()]
export const optionalverificationCodeValidators = [ Validators.minLength(6), Validators.maxLength(6), onlyNumbersValidator()]
export const phoneNumberValidators = [Validators.required, Validators.minLength(11), Validators.maxLength(11), onlyNumbersValidator(), phoneNumber()]
export const passwordValidators = [Validators.required, Validators.minLength(8), includesSpecial(), IncludesNumber(), includeUppercase()]
