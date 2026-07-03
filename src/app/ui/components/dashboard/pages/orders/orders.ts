import { Component, inject } from '@angular/core';
import { BreadCrumb, BreadCrumbLink } from "../../../global/bread-crumb/bread-crumb";
import { DASHBOARD_ROUTER_BASE_PATH, DASHBOARD_ROUTER_ORDERs_PATH } from '../../../../../logic/constants/dashboard/dashboard-routes.consts';
import { TableModule } from 'primeng/table';
import { Orders } from '../../../../../logic/services/orders/orders';
import { map } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
@Component({
  selector: 'app-orders',
  imports: [BreadCrumb, TableModule],
  templateUrl: './orders.html',
  styleUrl: './orders.scss',
})
export class OrdersPage {
    readonly bradCrumbLinks: BreadCrumbLink[] = [
      {
        title: 'داشبورد',
        link: `/${DASHBOARD_ROUTER_BASE_PATH}`
      },
      {
        title: 'لیست سفارشات',
        link: DASHBOARD_ROUTER_ORDERs_PATH
      }
    ];

    private ordersService = inject(Orders);
    data = toSignal(this.ordersService.$getList({pageNumber: 1, pageSize: 100}).pipe(map(res => res.data.data)))
}
