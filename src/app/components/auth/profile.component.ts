import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="header">
      <h1>
        <span class="material-icons">account_circle</span>
        My Profile
      </h1>
    </div>

    <div class="dashboard-card">
      <div class="profile-header">
        <div class="profile-avatar">
          <span class="material-icons">account_circle</span>
        </div>
        <div class="profile-info">
          <h2>John Doe</h2>
          <p>Administrator</p>
        </div>
      </div>

      <form (ngSubmit)="onSubmit()" class="profile-form">
        <div class="form-group">
          <label>
            <span class="material-icons">person</span>
            Full Name
          </label>
          <input 
            type="text" 
            [(ngModel)]="profile.fullName" 
            name="fullName" 
            required>
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">email</span>
            Email
          </label>
          <input 
            type="email" 
            [(ngModel)]="profile.email" 
            name="email" 
            required>
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">phone</span>
            Phone
          </label>
          <input 
            type="tel" 
            [(ngModel)]="profile.phone" 
            name="phone">
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">lock</span>
            Current Password
          </label>
          <input 
            type="password" 
            [(ngModel)]="profile.currentPassword" 
            name="currentPassword">
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">lock_open</span>
            New Password
          </label>
          <input 
            type="password" 
            [(ngModel)]="profile.newPassword" 
            name="newPassword">
        </div>

        <div class="form-group">
          <label>
            <span class="material-icons">lock_open</span>
            Confirm New Password
          </label>
          <input 
            type="password" 
            [(ngModel)]="profile.confirmPassword" 
            name="confirmPassword">
        </div>

        <div class="button-group">
          <button type="submit" class="btn btn-primary">
            <span class="material-icons">save</span>
            Save Changes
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
export class ProfileComponent {
  profile = {
    fullName: 'John Doe',
    email: 'john@example.com',
    phone: '555-0123',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  constructor(private router: Router) {}

  onSubmit() {
    console.log('Saving profile:', this.profile);
    // Here you would typically update the user profile
  }

  cancel() {
    this.router.navigate(['/']);
  }
}