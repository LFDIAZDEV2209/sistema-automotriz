import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface Client {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  notes: string;
}

@Component({
  selector: 'app-add-client',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="header">
      <h1>
        <span class="material-icons">person_add</span>
        Add New Client
      </h1>
    </div>

    <div class="dashboard-card">
      <form (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label>
            <span class="material-icons">badge</span>
            Client ID
          </label>
          <input 
            type="text" 
            [(ngModel)]="client.id" 
            name="id" 
            required
            placeholder="Enter client ID">
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">person</span>
            First Name
          </label>
          <input 
            type="text" 
            [(ngModel)]="client.firstName" 
            name="firstName" 
            required
            placeholder="Enter first name">
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">person</span>
            Last Name
          </label>
          <input 
            type="text" 
            [(ngModel)]="client.lastName" 
            name="lastName" 
            required
            placeholder="Enter last name">
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">email</span>
            Email Address
          </label>
          <input 
            type="email" 
            [(ngModel)]="client.email" 
            name="email" 
            required
            placeholder="Enter email address">
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">phone</span>
            Phone Number
          </label>
          <input 
            type="tel" 
            [(ngModel)]="client.phone" 
            name="phone" 
            required
            placeholder="Enter phone number">
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">home</span>
            Address
          </label>
          <input 
            type="text" 
            [(ngModel)]="client.address" 
            name="address"
            placeholder="Enter street address">
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">location_city</span>
            City
          </label>
          <input 
            type="text" 
            [(ngModel)]="client.city" 
            name="city"
            placeholder="Enter city">
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">map</span>
            State
          </label>
          <input 
            type="text" 
            [(ngModel)]="client.state" 
            name="state"
            placeholder="Enter state">
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">local_post_office</span>
            ZIP Code
          </label>
          <input 
            type="text" 
            [(ngModel)]="client.zipCode" 
            name="zipCode"
            placeholder="Enter ZIP code">
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">notes</span>
            Notes
          </label>
          <textarea 
            [(ngModel)]="client.notes" 
            name="notes"
            placeholder="Enter additional notes"
            rows="3"></textarea>
        </div>

        <div class="button-group">
          <button type="submit" class="btn btn-primary">
            <span class="material-icons">save</span>
            Save Client
          </button>
          <button type="button" class="btn btn-secondary" (click)="cancel()">
            <span class="material-icons">cancel</span>
            Cancel
          </button>
        </div>
      </form>
    </div>
  `
})
export class AddClientComponent {
  client: Client = {
    id: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    notes: ''
  };

  constructor(private router: Router) {}

  onSubmit() {
    // Here you would typically save the client data
    console.log('Saving client:', this.client);
    this.router.navigate(['/clients']);
  }

  cancel() {
    this.router.navigate(['/clients']);
  }
}