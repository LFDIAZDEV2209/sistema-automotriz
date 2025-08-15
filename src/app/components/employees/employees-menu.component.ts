import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-employees-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="header">
      <h1>
        <span class="material-icons">badge</span>
        Employees
      </h1>
    </div>

    <div class="dashboard-grid" style="grid-template-columns: repeat(2, 1fr);">
      <div class="dashboard-card" routerLink="/employees/add">
        <h3>
          <span class="material-icons">person_add</span>
          Add Employee
        </h3>
        <p>Register new employees in the system</p>
      </div>

      <div class="dashboard-card" routerLink="/employees/search">
        <h3>
          <span class="material-icons">search</span>
          Search Employees
        </h3>
        <p>Find and view employee information</p>
      </div>

      <div class="dashboard-card" routerLink="/employees/types">
        <h3>
          <span class="material-icons">work</span>
          Employee Types
        </h3>
        <p>Manage employee roles and types</p>
      </div>

      <div class="dashboard-card" routerLink="/employees/schedule">
        <h3>
          <span class="material-icons">schedule</span>
          Work Schedule
        </h3>
        <p>Manage employee work schedules</p>
      </div>

      <div class="dashboard-card" routerLink="/employees/performance">
        <h3>
          <span class="material-icons">analytics</span>
          Performance
        </h3>
        <p>Track employee performance metrics</p>
      </div>

      <div class="dashboard-card" routerLink="/employees/training">
        <h3>
          <span class="material-icons">school</span>
          Training
        </h3>
        <p>Manage employee training and certifications</p>
      </div>
    </div>
  `
})
export class EmployeesMenuComponent {}