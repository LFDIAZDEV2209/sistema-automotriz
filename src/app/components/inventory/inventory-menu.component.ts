import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-inventory-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="header">
      <h1>
        <span class="material-icons">inventory_2</span>
        Inventory
      </h1>
    </div>

    <div class="dashboard-grid" style="grid-template-columns: repeat(2, 1fr);">
      <div class="dashboard-card" routerLink="/inventory/register">
        <h3>
          <span class="material-icons">add_box</span>
          Register Items
        </h3>
        <p>Add new items to inventory</p>
      </div>

      <div class="dashboard-card" routerLink="/inventory/search">
        <h3>
          <span class="material-icons">search</span>
          Search Items
        </h3>
        <p>Search and view inventory items</p>
      </div>

      <div class="dashboard-card" routerLink="/inventory/list">
        <h3>
          <span class="material-icons">list</span>
          Item List
        </h3>
        <p>View all inventory items</p>
      </div>

      <div class="dashboard-card" routerLink="/inventory/categories">
        <h3>
          <span class="material-icons">category</span>
          Categories
        </h3>
        <p>Manage item categories</p>
      </div>

      <div class="dashboard-card" routerLink="/inventory/reports">
        <h3>
          <span class="material-icons">analytics</span>
          Inventory Reports
        </h3>
        <p>View inventory statistics and reports</p>
      </div>
    </div>
  `
})
export class InventoryMenuComponent {}