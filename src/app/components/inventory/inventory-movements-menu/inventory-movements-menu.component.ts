import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-inventory-movements-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './inventory-movements-menu.component.html',
  styleUrl: './inventory-movements-menu.component.scss'
})
export class InventoryMovementsMenuComponent {}
