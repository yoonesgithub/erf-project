import { FormControl, FormGroup } from "@angular/forms"

export type LoginPasswordBody = {
  phoneOrEmail: string,
  password: string
}

export type LoginPasswordForm = FormGroup<{
  phoneOrEmail: FormControl<string>,
  password: FormControl<string>
}>
