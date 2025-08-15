import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="header">
      <h1>Dashboard</h1>
    </header>
    
    <div class="dashboard-grid">
      <div class="dashboard-card">
        <h3>Active Work Orders</h3>
        <p>5 orders in progress</p>
        <span class="status status-active">Active</span>
      </div>
      
      <div class="dashboard-card">
        <h3>Pending Approvals</h3>
        <p>3 orders waiting</p>
        <span class="status status-pending">Pending</span>
      </div>
      
      <div class="dashboard-card" routerLink="/clients/add">
        <h3>
          <span class="material-icons">person_add</span>
          New Customer
        </h3>
        <p>Add a new customer to the system</p>
      </div>

      <div class="dashboard-card" routerLink="/suppliers/create">
        <h3>
          <span class="material-icons">add_business</span>
          New Supplier
        </h3>
        <p>Register a new supplier</p>
      </div>

      <div class="dashboard-card" routerLink="/employees/add">
        <h3>
          <span class="material-icons">person_add</span>
          New Employee
        </h3>
        <p>Add a new employee to the system</p>
      </div>

      <div class="dashboard-card" routerLink="/clients">
        <h3>
          <span class="material-icons">people</span>
          Customers
        </h3>
        <p>15 active customers</p>
      </div>

      <div class="dashboard-card" routerLink="/suppliers">
        <h3>
          <span class="material-icons">business</span>
          Suppliers
        </h3>
        <p>8 active suppliers</p>
      </div>

      <div class="dashboard-card" routerLink="/employees">
        <h3>
          <span class="material-icons">badge</span>
          Employees
        </h3>
        <p>12 active employees</p>
      </div>
    </div>
  `
})
export class DashboardComponent {}