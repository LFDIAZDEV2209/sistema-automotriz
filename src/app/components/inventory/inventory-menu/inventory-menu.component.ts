import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-inventory-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './inventory-menu.component.html',
  styleUrl: './inventory-menu.component.scss'
})
export class InventoryMenuComponent {}
