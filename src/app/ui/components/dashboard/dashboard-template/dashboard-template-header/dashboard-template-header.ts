import { Component, computed, inject } from '@angular/core';
import { Auth } from '../../../../../logic/services/auth/auth';
import { ApiUrlPipe } from '../../../../../logic/pipes/global/api-url.pipe';

@Component({
  selector: 'app-dashboard-template-header',
  imports: [
    ApiUrlPipe
  ],
  templateUrl: './dashboard-template-header.html',
  styleUrl: './dashboard-template-header.scss',
})
export class DashboardTemplateHeader {
    private auth = inject(Auth);
  user = this.auth.loggedInUser; // signal read-only
  username = computed(() => this.user()?.user?.name_Family ?? '');
  userCode = computed(() => this.user()?.user?.userCode ?? '');
  userProfilePhoto = computed(() => this.user()?.user?.imageProfileUrl ?? '');
}
