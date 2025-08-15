import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.scss'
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
