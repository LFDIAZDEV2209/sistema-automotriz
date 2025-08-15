import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-services-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="header">
      <h1>
        <span class="material-icons">home_repair_service</span>
        Services
      </h1>
    </div>

    <div class="dashboard-grid" style="grid-template-columns: repeat(2, 1fr);">
      <div class="dashboard-card" routerLink="/services/new">
        <h3>
          <span class="material-icons">add_circle</span>
          New Service
        </h3>
        <p>Create a new service request</p>
      </div>

      <div class="dashboard-card" routerLink="/services/inspect">
        <h3>
          <span class="material-icons">search</span>
          Vehicle Inspection
        </h3>
        <p>Perform vehicle inspection</p>
      </div>

      <div class="dashboard-card" routerLink="/services/approvals">
        <h3>
          <span class="material-icons">approval</span>
          Service Approvals
        </h3>
        <p>Request customer approval for services</p>
      </div>

      <div class="dashboard-card" routerLink="/services/status">
        <h3>
          <span class="material-icons">pending_actions</span>
          Service Status
        </h3>
        <p>Check service request status</p>
      </div>

      <div class="dashboard-card" routerLink="/services/history">
        <h3>
          <span class="material-icons">history</span>
          Service History
        </h3>
        <p>View service history by vehicle</p>
      </div>

      <div class="dashboard-card" routerLink="/services/schedule">
        <h3>
          <span class="material-icons">schedule</span>
          Service Schedule
        </h3>
        <p>View and manage service schedule</p>
      </div>
    </div>
  `
})
export class ServicesMenuComponent {}