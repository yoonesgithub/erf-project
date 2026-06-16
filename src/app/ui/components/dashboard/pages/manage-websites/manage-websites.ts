import { Component, inject, OnInit, signal } from '@angular/core';
import { BreadCrumb, BreadCrumbLink } from "../../../global/bread-crumb/bread-crumb";
import { DASHBOARD_ROUTER_BASE_PATH, DASHBOARD_ROUTER_WEBSITE_PATH } from '../../../../../logic/constants/dashboard/dashboard-routes.consts';
import { WebsiteListItem } from './website-list-item/website-list-item';
import { Website } from '../../../../../logic/services/websites/website';
import { CreateWebsiteBody, WebsiteItem } from '../../../../../logic/models/websites/websites-api.models';
import { DialogWebsite } from "../../dialogs/website-dialog/dialog-website";
import { Notif } from '../../../../../logic/services/global/notif';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  selector: 'app-manage-websites',
  imports: [BreadCrumb, WebsiteListItem, DialogWebsite, SkeletonModule],
  templateUrl: './manage-websites.html',
  styleUrl: './manage-websites.scss',
})
export class ManageWebsites implements OnInit {
  private notif = inject(Notif);
  ngOnInit(): void {
    this.loading.set(true);
    this.websiteService.$getList({pageNumber: 1, pageSize: 100}).subscribe({
      next: (res) => {
        this.websites.set(res.data.data);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    })
  }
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
  private websiteService = inject(Website);
  loading = signal<boolean>(false);
  websites = signal<WebsiteItem[]>([]);
  showDialog = signal<boolean>(false);
  createWebsite(website: CreateWebsiteBody) {
    this.creatingWebsite.set(true);
    this.websiteService.$post(website).subscribe({
      next: (res) => {
        this.notif.success('عملیات موفق', 'وبسایت جدید با موفقیت ثبت شد')
        this.showDialog.set(false);
        this.creatingWebsite.set(false);
        this.websites().unshift(res);
      },
      error: () => {
        this.creatingWebsite.set(false);
      }
    })
  }
  creatingWebsite = signal<boolean>(false);

}
