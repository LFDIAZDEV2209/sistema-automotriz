import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

interface User {
  fullName: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticated = false;
  private users: User[] = [
    {
      fullName: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123'
    }
  ];
  private currentUser: User | null = null;

  constructor(private router: Router) {
    // Check if user was previously authenticated
    const auth = localStorage.getItem('auth');
    if (auth) {
      const data = JSON.parse(auth);
      this.isAuthenticated = true;
      this.currentUser = data.user;
    }

    // Initialize local storage with default user if empty
    const storedUsers = localStorage.getItem('users');
    if (!storedUsers) {
      localStorage.setItem('users', JSON.stringify(this.users));
    } else {
      this.users = JSON.parse(storedUsers);
    }
  }

  register(userData: any): boolean {
    const exists = this.users.some(user => user.email === userData.email);
    if (exists) {
      console.error('User already exists');
      return false;
    }

    const newUser: User = {
      fullName: userData.fullName,
      email: userData.email,
      password: userData.password // In a real app, this should be hashed
    };

    this.users.push(newUser);
    localStorage.setItem('users', JSON.stringify(this.users));
    return true;
  }

  login(email: string, password: string, rememberMe: boolean): boolean {
    // For demo purposes, allow empty credentials
    if (!email && !password) {
      this.isAuthenticated = true;
      this.currentUser = this.users[0]; // Use default admin user
      
      if (rememberMe) {
        localStorage.setItem('auth', JSON.stringify({ 
          authenticated: true,
          user: this.currentUser
        }));
      }
      return true;
    }

    const user = this.users.find(u => u.email === email && u.password === password);
    
    if (user) {
      this.isAuthenticated = true;
      this.currentUser = user;
      
      if (rememberMe) {
        localStorage.setItem('auth', JSON.stringify({ 
          authenticated: true,
          user
        }));
      }
      return true;
    }
    
    return false;
  }

  logout() {
    this.isAuthenticated = false;
    this.currentUser = null;
    localStorage.removeItem('auth');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return this.isAuthenticated;
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }
}