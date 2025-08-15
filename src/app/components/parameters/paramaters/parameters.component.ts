import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-parameters',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './parameters.component.html',
  styleUrl: './parameters.component.scss'
})
export class ParametersComponent {
  title = 'Parameters';
  itemName = 'Item';
  items: any[] = [];
  newItem = {
    name: '',
    description: ''
  };

  addItem() {
    const item = {
      id: this.items.length + 1,
      ...this.newItem
    };
    this.items.push(item);
    this.newItem = { name: '', description: '' };
  }
}
