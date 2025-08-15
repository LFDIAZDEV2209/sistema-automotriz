import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-customers-menu',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="header">
      <h1>
        <span class="material-icons">people</span>
        Customers
      </h1>
    </div>

    <div class="dashboard-grid" style="grid-template-columns: repeat(2, 1fr);">
      <div class="dashboard-card" routerLink="/clients" routerLinkActive="active">
        <h3>
          <span class="material-icons">person_add</span>
          Add Client
        </h3>
        <p>Register new clients in the system</p>
      </div>

      <div class="dashboard-card" routerLink="/vehicles" routerLinkActive="active">
        <h3>
          <span class="material-icons">directions_car</span>
          Manage Vehicles
        </h3>
        <p>View and manage client vehicles</p>
      </div>

      <div class="dashboard-card" routerLink="/customers/search">
        <h3>
          <span class="material-icons">search</span>
          Search Customers
        </h3>
        <p>Search and view customer information</p>
      </div>
    </div>
  `
})
export class CustomersMenuComponent {}