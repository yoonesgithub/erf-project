import { Component, effect, inject, signal } from '@angular/core';
import { FormControl, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FileSelector } from '../../../../directives/file-selector';
import { FloatLabelModule } from 'primeng/floatlabel';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { InputTextModule } from 'primeng/inputtext';
import { TogglePassword } from '../../../../directives/toggle-password';
import { DatePicker } from '../../../global/date-picker/date-picker';
import { Datepicker } from '../../../../../logic/services/global/datepicker';
import { passwordConfirmMatch, passwordValidators, phoneNumberValidators } from '../../../../../logic/utility/global/validators';
import { FileSelectionDirectiveOutput } from '../../../../../logic/models/global/file.models';
import _ from 'lodash';
import { ActivatedRouteHelper } from '../../../../../logic/services/global/activated-route-helper';
import { EditProfileForm, ProfileData } from '../../../../../logic/models/user-profile/api/user-profile-api.models';
import { ChangePasswordForm } from '../../../../../logic/models/auth/api-auth-change-password.models';

@Component({
  selector: 'app-edit-profile',
  imports: [
    ReactiveFormsModule,
    FileSelector,
     FloatLabelModule,
    ToggleSwitchModule,
    InputTextModule,
    TogglePassword,
    DatePicker
  ],
  templateUrl: './edit-profile.html',
  styleUrl: './edit-profile.scss',
  providers: [ActivatedRouteHelper]
})
export class EditProfile {
  // services
  private date = inject(Datepicker);
  // neded data
  private ARH = inject(ActivatedRouteHelper);
  profile = this.ARH.resolverDataComputed<ProfileData>('profile')
  // form
  private fb = inject(NonNullableFormBuilder);
  editProfileForm = this.fb.group<EditProfileForm>({
    email: this.fb.control('', {validators: [Validators.required, Validators.email]}),
    phoneNumber: this.fb.control('', {validators: phoneNumberValidators}),
    tarikhTavalod: this.fb.control(''),
    tarikhTavalodPersian: this.fb.control(''),
    nameFamily: this.fb.control('', {validators: [Validators.required]}),
    is_Giv_Email: this.fb.control(false),
    is_Giv_SMS: this.fb.control(false),
  })
  get tarikhTavalodController() {
    return this.editProfileForm.controls.tarikhTavalod as FormControl
  }
  get tarikhTavalodPersianController() {
    return this.editProfileForm.controls.tarikhTavalodPersian as FormControl
  }
  setEditProfileFormByResponse = effect(() => {
    this.editProfileForm.patchValue({
      ...this.profile(),
      nameFamily: this.profile().name_Family,
    });
    if (this.profile().date_Tavalod != null) {
      this.setTarikhTavalod(this.profile().date_Tavalod as string);
    }
  })


  showDatepicker = signal<boolean>(false);
  setTarikhTavalod(gregDateString: string) {
    this.tarikhTavalodController.setValue(gregDateString);
    const persianValue = this.date.gregStringToShamsiString(gregDateString);
    this.tarikhTavalodPersianController.setValue(persianValue);
    this.editProfileForm.markAllAsTouched();
  }

  // change password
  // form
  changePasswordForm = this.fb.group<ChangePasswordForm>({
    currentPassword: this.fb.control('', {validators: passwordValidators}),
    newPassword: this.fb.control('', {validators: passwordValidators}),
    confirmNewPassword: this.fb.control('', {validators: passwordValidators}),
  },
  {
    validators: [passwordConfirmMatch('newPassword', 'confirmNewPassword')]
  }
)
changePasswordLoading = signal<boolean>(false);
changePassword() {
  const body = this.changePasswordForm.getRawValue();

}
  // change profile photo

localUrl = signal<null | string>(null)
setProfilePhoto(outPut: FileSelectionDirectiveOutput) {
  this.localUrl.set(outPut.url);
}
readonly settingProfilePhoto = signal<boolean>(false);
  // change profile info
  editUserInformations() {
    console.log(this.editProfileForm.getRawValue());
    const body = this.editProfileForm.getRawValue();
    _.omit(body, 'tarikhTavalodPersian')
  }
  readonly edittingUserInformations = signal<boolean>(false);
}
