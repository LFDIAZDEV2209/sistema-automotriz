import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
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