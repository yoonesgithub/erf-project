import { FormControl } from "@angular/forms"
// api
export type ChangePasswordBody = {
  currentPassword: string,
  newPassword: string,
  confirmNewPassword: string
}
export type ChangePasswordSuccessResponse = {
  message: string
}

// form
export type ChangePasswordForm = {
  currentPassword: FormControl<string>
  newPassword: FormControl<string>
  confirmNewPassword: FormControl<string>
}
