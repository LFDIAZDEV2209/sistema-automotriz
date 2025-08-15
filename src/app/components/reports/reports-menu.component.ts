import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-reports-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './reports-menu.component.html',
  styleUrl: './reports-menu.component.scss'
})
export class ReportsMenuComponent {}