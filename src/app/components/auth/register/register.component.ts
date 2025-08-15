import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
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