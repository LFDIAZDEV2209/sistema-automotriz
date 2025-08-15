import { Component, HostListener } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  template: `
    @if (authService.isLoggedIn()) {
      <div class="app-container" [class.menu-collapsed]="menuCollapsed">
        <aside class="sidebar">
          <div class="sidebar-header">
            <h2>Auto Workshop</h2>
            <button class="menu-toggle" (click)="toggleMenu()">
              <span class="material-icons">{{ menuCollapsed ? 'chevron_right' : 'chevron_left' }}</span>
            </button>
          </div>
          <ul class="nav-menu">
            <li class="nav-item" routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
              <span class="material-icons">dashboard</span>
              <span class="nav-text">Dashboard</span>
            </li>
            <li class="nav-item" routerLink="/work-orders" routerLinkActive="active">
              <span class="material-icons">build</span>
              <span class="nav-text">Work Orders</span>
            </li>
            <li class="nav-item" routerLink="/services" routerLinkActive="active">
              <span class="material-icons">home_repair_service</span>
              <span class="nav-text">Services</span>
            </li>
            <li class="nav-item" routerLink="/customers" routerLinkActive="active">
              <span class="material-icons">people</span>
              <span class="nav-text">Customers</span>
            </li>
            <li class="nav-item" routerLink="/inventory" routerLinkActive="active">
              <span class="material-icons">inventory_2</span>
              <span class="nav-text">Inventory</span>
            </li>
            <li class="nav-item" routerLink="/inventory/movements" routerLinkActive="active">
              <span class="material-icons">swap_horiz</span>
              <span class="nav-text">Movements</span>
            </li>
            <li class="nav-item" routerLink="/employees" routerLinkActive="active">
              <span class="material-icons">badge</span>
              <span class="nav-text">Employees</span>
            </li>
            <li class="nav-item" routerLink="/reports" routerLinkActive="active">
              <span class="material-icons">assessment</span>
              <span class="nav-text">Reports</span>
            </li>
            <li class="nav-item" routerLink="/parameters" routerLinkActive="active">
              <span class="material-icons">settings</span>
              <span class="nav-text">Parameters</span>
            </li>
            <li class="nav-item" routerLink="/profile" routerLinkActive="active">
              <span class="material-icons">account_circle</span>
              <span class="nav-text">My Profile</span>
            </li>
            <li class="nav-item" (click)="logout()">
              <span class="material-icons">logout</span>
              <span class="nav-text">Logout</span>
            </li>
          </ul>
        </aside>
        
        <main class="main-content" [class.fade]="isScrolling">
          <router-outlet></router-outlet>
        </main>
      </div>
    } @else {
      <router-outlet></router-outlet>
    }
  `
})
export class App {
  name = 'Auto Workshop Management';
  menuCollapsed = false;
  isScrolling = false;
  scrollTimeout: any;

  constructor(public authService: AuthService) {}

  @HostListener('window:scroll', ['$event'])
  onScroll() {
    this.isScrolling = true;
    clearTimeout(this.scrollTimeout);
    this.scrollTimeout = setTimeout(() => {
      this.isScrolling = false;
    }, 150);
  }

  toggleMenu() {
    this.menuCollapsed = !this.menuCollapsed;
  }

  logout() {
    this.authService.logout();
  }
}