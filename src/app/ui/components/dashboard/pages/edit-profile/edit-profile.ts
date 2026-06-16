import { Component, effect, inject, signal } from '@angular/core';
import { FormControl, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FileSelector } from '../../../../directives/file-selector';
import { FloatLabelModule } from 'primeng/floatlabel';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { InputTextModule } from 'primeng/inputtext';
import { TogglePassword } from '../../../../directives/toggle-password';
import { passwordConfirmMatch, passwordValidators, phoneNumberValidators } from '../../../../../logic/utility/global/validators';
import { FileSelectionDirectiveOutput } from '../../../../../logic/models/global/file.models';
import _ from 'lodash';
import { ActivatedRouteHelper } from '../../../../../logic/services/global/activated-route-helper';
import { EditProfileForm, ProfileData } from '../../../../../logic/models/user-profile/api/user-profile-api.models';
import { ChangePasswordForm } from '../../../../../logic/models/auth/api-auth-change-password.models';
import { UserProfile } from '../../../../../logic/services/user-profile/user-profile';
import { Auth } from '../../../../../logic/services/auth/auth';
import { Notif } from '../../../../../logic/services/global/notif';

@Component({
  selector: 'app-edit-profile',
  imports: [
    ReactiveFormsModule,
    FileSelector,
     FloatLabelModule,
    ToggleSwitchModule,
    InputTextModule,
    TogglePassword,
  ],
  templateUrl: './edit-profile.html',
  styleUrl: './edit-profile.scss',
  providers: [ActivatedRouteHelper]
})
export class EditProfile {
  // services
  private userService = inject(UserProfile);
  private auth = inject(Auth);
  private notif = inject(Notif);
  // neded data
  private ARH = inject(ActivatedRouteHelper);
  profile = this.ARH.resolverDataComputed<ProfileData>('profile')
  // form
  private fb = inject(NonNullableFormBuilder);
  editProfileForm = this.fb.group<EditProfileForm>({
    email: this.fb.control('', {validators: [Validators.required, Validators.email]}),
    phoneNumber: this.fb.control('', {validators: phoneNumberValidators}),
    tarikhTavalod: this.fb.control(''),
    nameFamily: this.fb.control('', {validators: [Validators.required]}),
    is_Giv_Email: this.fb.control(false),
    is_Giv_SMS: this.fb.control(false),
  })
  get tarikhTavalodController() {
    return this.editProfileForm.controls.tarikhTavalod as FormControl
  }
  setEditProfileFormByResponse = effect(() => {
    if (this.profile().profileImageUrl) {
      this.localUrl.set(this.profile().profileImageUrl)
    }
    this.editProfileForm.patchValue({
      ...this.profile(),
      nameFamily: this.profile().name_Family,
      tarikhTavalod: this.profile().date_Tavalod || ''
    });
  })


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
  this.settingProfilePhoto.set(true);
  this.localUrl.set(outPut.url);
  this.userService.$changeProfilePhoto({file: outPut.file}).subscribe({
    next: (res) => {
      this.notif.success('عملیات موفق', 'تصویر با موفقیت ویرایش شد');
      this.settingProfilePhoto.set(false);
      this.auth.changeUserprofileUrl(res.data);
    },
    error: () => {
      this.settingProfilePhoto.set(false);
    }
  })
}
readonly settingProfilePhoto = signal<boolean>(false);
  // change profile info
  editUserInformations() {
    const body = this.editProfileForm.getRawValue();
    this.edittingUserInformations.set(true);
    this.userService.$editInformation(body).subscribe({
      next:(res) => {
        this.notif.success('عملیات موفق', 'اطلاعات کاربری با موفقیت ویرایش شد');
        this.auth.changeUserprofileName(res.data.name_Family);
        this.edittingUserInformations.set(false);
      },
      error:() => {
        this.edittingUserInformations.set(false);
      }
    })

  }
  readonly edittingUserInformations = signal<boolean>(false);
}
