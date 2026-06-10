import { Component, signal } from '@angular/core';
import { BreadCrumb, BreadCrumbLink } from "../../../global/bread-crumb/bread-crumb";
import { DASHBOARD_ROUTER_BASE_PATH, DASHBOARD_ROUTER_WEBSITE_PATH } from '../../../../../logic/constants/dashboard/dashboard-routes.consts';
import { WebsiteListItem } from './website-list-item/website-list-item';

@Component({
  selector: 'app-manage-websites',
  imports: [BreadCrumb, WebsiteListItem],
  templateUrl: './manage-websites.html',
  styleUrl: './manage-websites.scss',
})
export class ManageWebsites {
  links = signal<BreadCrumbLink[]>([
    {
      title: 'داشبورد',
      link: DASHBOARD_ROUTER_BASE_PATH
    },
    {
      title: 'مدیریت وبسایت ها',
      link: DASHBOARD_ROUTER_WEBSITE_PATH
    },
  ])
}
