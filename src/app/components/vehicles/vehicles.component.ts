import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-vehicles',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './vehicles.component.html',
  styleUrl: './vehicles.component.scss'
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