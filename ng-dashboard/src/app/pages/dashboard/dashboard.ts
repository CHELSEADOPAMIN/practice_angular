import { Component } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { DashboardService, Order } from '../../services/dashboard';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [AsyncPipe, NgFor, NgIf],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  stats$;
  orders$;
  apiDown$;

  constructor(private dashboardService: DashboardService) {
    this.apiDown$ = this.dashboardService.apiDown$;
    this.stats$ = this.dashboardService.getStats();
    this.orders$ = this.dashboardService.getRecentOrders();
  }
}

