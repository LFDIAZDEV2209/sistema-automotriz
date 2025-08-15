import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-vehicles',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="header">
      <h1>Vehicle Management</h1>
      <h3>Client: {{clientName}}</h3>
    </div>
    
    <div class="dashboard-card">
      <h3>Add New Vehicle</h3>
      <form (ngSubmit)="addVehicle()">
        <div class="form-group">
          <label>Make</label>
          <input type="text" [(ngModel)]="newVehicle.make" name="make" required>
        </div>
        <div class="form-group">
          <label>Model</label>
          <input type="text" [(ngModel)]="newVehicle.model" name="model" required>
        </div>
        <div class="form-group">
          <label>Year</label>
          <input type="number" [(ngModel)]="newVehicle.year" name="year" required>
        </div>
        <div class="form-group">
          <label>VIN</label>
          <input type="text" [(ngModel)]="newVehicle.vin" name="vin" required>
        </div>
        <button type="submit" class="btn btn-primary">
          <span class="material-icons">add</span>
          Add Vehicle
        </button>
      </form>
    </div>

    <div class="work-orders-grid">
      @for (vehicle of vehicles; track vehicle.vin) {
        <div class="dashboard-card">
          <h3>{{vehicle.year}} {{vehicle.make}} {{vehicle.model}}</h3>
          <div class="work-order-details">
            <p><strong>VIN:</strong> {{vehicle.vin}}</p>
          </div>
          <button class="btn btn-primary">
            <span class="material-icons">build</span>
            Create Work Order
          </button>
        </div>
      }
    </div>
  `
})
export class VehiclesComponent {
  clientName = 'John Doe'; // This would be set based on route params
  vehicles = [
    { make: 'Toyota', model: 'Camry', year: 2020, vin: 'ABC123' }
  ];

  newVehicle = {
    make: '',
    model: '',
    year: 2025,
    vin: ''
  };

  addVehicle() {
    this.vehicles.push({...this.newVehicle});
    this.newVehicle = {
      make: '',
      model: '',
      year: 2025,
      vin: ''
    };
  }
}