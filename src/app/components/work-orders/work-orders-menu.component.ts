import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-work-orders-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="header">
      <h1>
        <span class="material-icons">build</span>
        Work Orders Management
      </h1>
    </div>

    <div class="dashboard-grid">
      <div class="dashboard-card" routerLink="/work-orders/create">
        <h3>
          <span class="material-icons">add_circle</span>
          Create Work Order
        </h3>
        <p>Create a new work order for a vehicle</p>
      </div>

      <div class="dashboard-card" routerLink="/work-orders/assign">
        <h3>
          <span class="material-icons">assignment_ind</span>
          Assign Work Order
        </h3>
        <p>Assign work orders to technicians</p>
      </div>

      <div class="dashboard-card" routerLink="/work-orders/list">
        <h3>
          <span class="material-icons">list_alt</span>
          Manage Work Orders
        </h3>
        <p>View and update work order status</p>
      </div>
    </div>
  `
})
export class WorkOrdersMenuComponent {}