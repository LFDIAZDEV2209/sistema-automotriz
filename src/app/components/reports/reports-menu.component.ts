import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-reports-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="header">
      <h1>
        <span class="material-icons">assessment</span>
        Reports
      </h1>
    </div>

    <div class="dashboard-grid" style="grid-template-columns: repeat(2, 1fr);">
      <div class="dashboard-card" routerLink="/reports/sales">
        <h3>
          <span class="material-icons">point_of_sale</span>
          Sales Reports
        </h3>
        <p>View sales performance and trends</p>
      </div>

      <div class="dashboard-card" routerLink="/reports/inventory">
        <h3>
          <span class="material-icons">inventory_2</span>
          Inventory Reports
        </h3>
        <p>Stock levels and movement analysis</p>
      </div>

      <div class="dashboard-card" routerLink="/reports/services">
        <h3>
          <span class="material-icons">build</span>
          Service Reports
        </h3>
        <p>Service performance and statistics</p>
      </div>

      <div class="dashboard-card" routerLink="/reports/customers">
        <h3>
          <span class="material-icons">people</span>
          Customer Reports
        </h3>
        <p>Customer analytics and history</p>
      </div>

      <div class="dashboard-card" routerLink="/reports/employees">
        <h3>
          <span class="material-icons">badge</span>
          Employee Reports
        </h3>
        <p>Employee performance metrics</p>
      </div>

      <div class="dashboard-card" routerLink="/reports/financial">
        <h3>
          <span class="material-icons">payments</span>
          Financial Reports
        </h3>
        <p>Revenue and expense analysis</p>
      </div>

      <div class="dashboard-card" routerLink="/reports/suppliers">
        <h3>
          <span class="material-icons">business</span>
          Supplier Reports
        </h3>
        <p>Supplier performance and orders</p>
      </div>

      <div class="dashboard-card" routerLink="/reports/custom">
        <h3>
          <span class="material-icons">tune</span>
          Custom Reports
        </h3>
        <p>Create customized reports</p>
      </div>
    </div>
  `
})
export class ReportsMenuComponent {}