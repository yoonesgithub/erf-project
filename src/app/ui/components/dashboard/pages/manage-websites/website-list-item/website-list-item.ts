import { Component, input } from '@angular/core';
import { DASHBOARD_ROUTER_WEBSITE_PATH } from '../../../../../../logic/constants/dashboard/dashboard-routes.consts';
import { RouterLink } from '@angular/router';
import { ApiUrlPipe } from '../../../../../../logic/pipes/global/api-url-pipe';
import { SmartLinkPipe } from '../../../../../../logic/pipes/global/smart-link-pipe';
import { WebsiteItem } from '../../../../../../logic/models/websites/websites-api.models';

@Component({
  selector: 'app-website-list-item',
  imports: [RouterLink, ApiUrlPipe, SmartLinkPipe],
  templateUrl: './website-list-item.html',
  styleUrl: './website-list-item.scss',
})
export class WebsiteListItem {
  website = input.required<WebsiteItem>();
  websiteLink = `../${DASHBOARD_ROUTER_WEBSITE_PATH}`
}
