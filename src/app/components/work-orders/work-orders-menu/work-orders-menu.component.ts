import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-work-orders-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './work-orders-menu.component.html',
  styleUrl: './work-orders-menu.component.scss'
})
export class WorkOrdersMenuComponent {}
