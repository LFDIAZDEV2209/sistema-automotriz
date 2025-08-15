import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-employees-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './employees-menu.component.html',
  styleUrl: './employees-menu.component.scss'
})
export class EmployeesMenuComponent {}
