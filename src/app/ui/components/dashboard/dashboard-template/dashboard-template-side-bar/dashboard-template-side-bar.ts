import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DASHBOARD_ROUTER_ADD_ORDER_PATH, DASHBOARD_ROUTER_EDIT_PROFILE_PATH, DASHBOARD_ROUTER_ORDERs_PATH, DASHBOARD_ROUTER_WEBSITE_PATH } from '../../../../../logic/constants/dashboard/dashboard-routes.consts';

export interface SideBarLink {
  path: string,
  icon: string,
  title: string
}

@Component({
  selector: 'app-dashboard-template-side-bar',
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './dashboard-template-side-bar.html',
  styleUrl: './dashboard-template-side-bar.scss',
})
export class DashboardTemplateSideBar {
  sideBarLinks = signal<SideBarLink[]>(
    [
    {
    path: DASHBOARD_ROUTER_EDIT_PROFILE_PATH,
    title: 'مدیریت حساب کاربری',
    icon: 'admin.svg'
    },
    {
    path: DASHBOARD_ROUTER_WEBSITE_PATH,
    title: 'مدیریت وبسایت ها',
    icon: 'websites.svg'
    },
    {
    path: DASHBOARD_ROUTER_ADD_ORDER_PATH,
    title: 'ثبت سفارش تولید محتوا',
    icon: 'add-order.svg'
    },
    {
    path: DASHBOARD_ROUTER_ORDERs_PATH,
    title: 'سفارشات',
    icon: 'orders.svg'
    },
    ]
  )
}
