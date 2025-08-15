import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="login-container">
      <div class="login-card">
        <div class="login-header">
          <span class="material-icons">build</span>
          <h1>Auto Workshop</h1>
        </div>
        
        <form (ngSubmit)="onSubmit()" class="login-form">
          <div class="form-group">
            <label>
              <span class="material-icons">email</span>
              Email
            </label>
            <input 
              type="email" 
              [(ngModel)]="email" 
              name="email" 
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
                [(ngModel)]="password" 
                name="password" 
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

          <div class="form-group remember-me">
            <label class="checkbox-container">
              <input 
                type="checkbox" 
                [(ngModel)]="rememberMe" 
                name="rememberMe">
              <span class="checkbox-text">Remember me</span>
            </label>
          </div>

          <button type="submit" class="btn btn-primary login-button">
            <span class="material-icons">login</span>
            Sign In
          </button>

          <div class="create-account-section">
            <p>Don't have an account?</p>
            <a routerLink="/register" class="btn btn-secondary">
              <span class="material-icons">person_add</span>
              Create Account
            </a>
          </div>
        </form>
      </div>
    </div>
  `
})
export class LoginComponent {
  email = '';
  password = '';
  rememberMe = false;
  showPassword = false;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {
    // Redirect to dashboard if already logged in
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/']);
    }
  }

  onSubmit() {
    if (this.authService.login(this.email, this.password, this.rememberMe)) {
      this.router.navigate(['/']);
    }
  }
}