import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  employeeType: string;
  hireDate: string;
  emergencyContact: string;
  emergencyPhone: string;
  notes: string;
}

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="header">
      <h1>
        <span class="material-icons">person_add</span>
        Add New Employee
      </h1>
    </div>

    <div class="dashboard-card">
      <form (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label>
            <span class="material-icons">badge</span>
            Employee ID
          </label>
          <input 
            type="text" 
            [(ngModel)]="employee.id" 
            name="id" 
            required
            placeholder="Enter employee ID">
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">person</span>
            First Name
          </label>
          <input 
            type="text" 
            [(ngModel)]="employee.firstName" 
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
            [(ngModel)]="employee.lastName" 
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
            [(ngModel)]="employee.email" 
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
            [(ngModel)]="employee.phone" 
            name="phone" 
            required
            placeholder="Enter phone number">
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">work</span>
            Employee Type
          </label>
          <select [(ngModel)]="employee.employeeType" name="employeeType" required>
            <option value="">Select employee type</option>
            <option value="mechanic">Mechanic</option>
            <option value="technician">Technician</option>
            <option value="supervisor">Supervisor</option>
            <option value="admin">Administrator</option>
          </select>
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">event</span>
            Hire Date
          </label>
          <input 
            type="date" 
            [(ngModel)]="employee.hireDate" 
            name="hireDate" 
            required>
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">home</span>
            Address
          </label>
          <input 
            type="text" 
            [(ngModel)]="employee.address" 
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
            [(ngModel)]="employee.city" 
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
            [(ngModel)]="employee.state" 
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
            [(ngModel)]="employee.zipCode" 
            name="zipCode"
            placeholder="Enter ZIP code">
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">contact_phone</span>
            Emergency Contact
          </label>
          <input 
            type="text" 
            [(ngModel)]="employee.emergencyContact" 
            name="emergencyContact"
            required
            placeholder="Enter emergency contact name">
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">phone</span>
            Emergency Phone
          </label>
          <input 
            type="tel" 
            [(ngModel)]="employee.emergencyPhone" 
            name="emergencyPhone"
            required
            placeholder="Enter emergency contact phone">
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">notes</span>
            Notes
          </label>
          <textarea 
            [(ngModel)]="employee.notes" 
            name="notes"
            placeholder="Enter additional notes"
            rows="3"></textarea>
        </div>

        <div class="button-group">
          <button type="submit" class="btn btn-primary">
            <span class="material-icons">save</span>
            Save Employee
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
export class AddEmployeeComponent {
  employee: Employee = {
    id: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    employeeType: '',
    hireDate: '',
    emergencyContact: '',
    emergencyPhone: '',
    notes: ''
  };

  constructor(private router: Router) {}

  onSubmit() {
    // Here you would typically save the employee data
    console.log('Saving employee:', this.employee);
    this.router.navigate(['/employees']);
  }

  cancel() {
    this.router.navigate(['/employees']);
  }
}