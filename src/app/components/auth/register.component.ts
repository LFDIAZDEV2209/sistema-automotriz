import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="login-container">
      <div class="login-card">
        <div class="login-header">
          <span class="material-icons">person_add</span>
          <h1>Create Account</h1>
        </div>
        
        <form (ngSubmit)="onSubmit()" class="login-form">
          <div class="form-group">
            <label>
              <span class="material-icons">person</span>
              Full Name
            </label>
            <input 
              type="text" 
              [(ngModel)]="user.fullName" 
              name="fullName" 
              required
              placeholder="Enter your full name">
          </div>

          <div class="form-group">
            <label>
              <span class="material-icons">email</span>
              Email
            </label>
            <input 
              type="email" 
              [(ngModel)]="user.email" 
              name="email" 
              required
              placeholder="Enter your email">
          </div>

          <div class="form-group">
            <label>
              <span class="material-icons">lock</span>
              Password
            </label>
            <div class="password-input">
              <input 
                [type]="showPassword ? 'text' : 'password'"
                [(ngModel)]="user.password" 
                name="password" 
                required
                placeholder="Enter your password">
              <button 
                type="button" 
                class="toggle-password"
                (click)="showPassword = !showPassword">
                <span class="material-icons">
                  {{showPassword ? 'visibility_off' : 'visibility'}}
                </span>
              </button>
            </div>
          </div>

          <div class="form-group">
            <label>
              <span class="material-icons">lock_outline</span>
              Confirm Password
            </label>
            <div class="password-input">
              <input 
                [type]="showPassword ? 'text' : 'password'"
                [(ngModel)]="user.confirmPassword" 
                name="confirmPassword" 
                required
                placeholder="Confirm your password">
            </div>
          </div>

          <button 
            type="submit" 
            class="btn btn-primary login-button"
            [disabled]="!isFormValid()">
            <span class="material-icons">person_add</span>
            Create Account
          </button>

          <div class="create-account-section">
            <p>Already have an account?</p>
            <button type="button" class="btn btn-secondary" (click)="navigateToLogin()">
              <span class="material-icons">login</span>
              Sign In
            </button>
          </div>
        </form>
      </div>
    </div>
  `
})
export class RegisterComponent {
  user = {
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  };
  showPassword = false;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  isFormValid(): boolean {
    return (
      this.user.fullName.length > 0 &&
      this.user.email.length > 0 &&
      this.user.password.length > 0 &&
      this.user.password === this.user.confirmPassword
    );
  }

  onSubmit() {
    if (this.isFormValid()) {
      const success = this.authService.register(this.user);
      if (success) {
        this.router.navigate(['/login']);
      }
    }
  }

  navigateToLogin() {
    this.router.navigate(['/login']);
  }
}