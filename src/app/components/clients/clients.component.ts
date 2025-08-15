import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="header">
      <h1>Client Management</h1>
    </div>
    
    <div class="dashboard-card">
      <h3>Add New Client</h3>
      <form (ngSubmit)="addClient()">
        <div class="form-group">
          <label>Full Name</label>
          <input type="text" [(ngModel)]="newClient.name" name="name" required>
        </div>
        <div class="form-group">
          <label>Phone</label>
          <input type="tel" [(ngModel)]="newClient.phone" name="phone" required>
        </div>
        <div class="form-group">
          <label>Email</label>
          <input type="email" [(ngModel)]="newClient.email" name="email" required>
        </div>
        <button type="submit" class="btn btn-primary">
          <span class="material-icons">person_add</span>
          Add Client
        </button>
      </form>
    </div>

    <div class="work-orders-grid">
      @for (client of clients; track client.id) {
        <div class="dashboard-card">
          <h3>{{client.name}}</h3>
          <div class="work-order-details">
            <p><strong>Phone:</strong> {{client.phone}}</p>
            <p><strong>Email:</strong> {{client.email}}</p>
            <p><strong>Vehicles:</strong> {{client.vehicles.length}}</p>
          </div>
          <button class="btn btn-primary" (click)="showVehicles(client)">
            <span class="material-icons">directions_car</span>
            Manage Vehicles
          </button>
        </div>
      }
    </div>
  `
})
export class ClientsComponent {
  clients = [
    {
      id: 1,
      name: 'John Doe',
      phone: '555-0123',
      email: 'john@example.com',
      vehicles: [
        { make: 'Toyota', model: 'Camry', year: 2020, vin: 'ABC123' }
      ]
    }
  ];

  newClient = {
    name: '',
    phone: '',
    email: ''
  };

  addClient() {
    const client = {
      id: this.clients.length + 1,
      ...this.newClient,
      vehicles: []
    };
    this.clients.push(client);
    this.newClient = { name: '', phone: '', email: '' };
  }

  showVehicles(client: any) {
    // To be implemented with routing
  }
}