import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-suppliers-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './suppliers-menu.component.html',
  styleUrl: './suppliers-menu.component.scss'
})
export class SuppliersMenuComponent {}