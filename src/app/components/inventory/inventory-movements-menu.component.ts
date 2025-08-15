import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-inventory-movements-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="header">
      <h1>
        <span class="material-icons">swap_horiz</span>
        Inventory Movements
      </h1>
    </div>

    <div class="dashboard-grid" style="grid-template-columns: repeat(2, 1fr);">
      <div class="dashboard-card" routerLink="/inventory/movements/sales">
        <h3>
          <span class="material-icons">point_of_sale</span>
          Sales
        </h3>
        <p>Register product sales</p>
      </div>

      <div class="dashboard-card" routerLink="/inventory/movements/purchases">
        <h3>
          <span class="material-icons">shopping_cart</span>
          Purchases
        </h3>
        <p>Register product purchases</p>
      </div>

      <div class="dashboard-card" routerLink="/inventory/movements/returns">
        <h3>
          <span class="material-icons">assignment_return</span>
          Returns
        </h3>
        <p>Process product returns</p>
      </div>

      <div class="dashboard-card" routerLink="/inventory/movements/adjustments">
        <h3>
          <span class="material-icons">tune</span>
          Inventory Adjustment
        </h3>
        <p>Adjust inventory quantities</p>
      </div>

      <div class="dashboard-card" routerLink="/inventory/movements/transfers">
        <h3>
          <span class="material-icons">compare_arrows</span>
          Merchandise Transfer
        </h3>
        <p>Transfer products between locations</p>
      </div>
    </div>
  `
})
export class InventoryMovementsMenuComponent {}