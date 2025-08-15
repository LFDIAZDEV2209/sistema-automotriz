import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-suppliers-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="header">
      <h1>
        <span class="material-icons">business</span>
        Suppliers
      </h1>
    </div>

    <div class="dashboard-grid" style="grid-template-columns: repeat(2, 1fr);">
      <div class="dashboard-card" routerLink="/suppliers/create">
        <h3>
          <span class="material-icons">add_business</span>
          Add Supplier
        </h3>
        <p>Register new suppliers in the system</p>
      </div>

      <div class="dashboard-card" routerLink="/suppliers/search">
        <h3>
          <span class="material-icons">search</span>
          Search Suppliers
        </h3>
        <p>Find and view supplier information</p>
      </div>
    </div>
  `
})
export class SuppliersMenuComponent {}