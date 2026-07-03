import { inject, Injectable } from '@angular/core';
import { Api } from '../global/api';
import { map, Observable } from 'rxjs';
import { EditProfileBody, ProfileResponse, SetProfileImgBody, SetProfileImgResponse } from '../../models/user-profile/api/user-profile-api.models';
import { compeleteApiMediaUrl } from '../../utility/global/api.utl';
import { objectToFormData } from '../../utility/global/global.utl';
import { CHANGE_USER_PROFILE_INFORMATIONS_API_URL, SET_USER_PROFILE_PHOTO_API_URL, USER_PROFILE_API_BASE_URL } from '../../constants/user-profile/user-profile.constants';

@Injectable({
  providedIn: 'root',
})
export class UserProfile {
  private api = inject(Api);

  get $get(): Observable<ProfileResponse> {
    return this.api.$get<ProfileResponse>(USER_PROFILE_API_BASE_URL).pipe(
      map(res => ({
        ...res,
        data: {
          ...res.data,
          profileImageUrl: compeleteApiMediaUrl(res.data.profileImageUrl || '')
        }
      }))
    )
  }

  $changeProfilePhoto = (body: SetProfileImgBody) =>
       this.api.$post<SetProfileImgResponse>(SET_USER_PROFILE_PHOTO_API_URL, objectToFormData(body));

 $editInformation = (body: EditProfileBody) =>
  this.api.$put<ProfileResponse>(CHANGE_USER_PROFILE_INFORMATIONS_API_URL, body, false);
}
