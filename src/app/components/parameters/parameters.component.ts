import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-parameters',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="header">
      <h1>{{title}}</h1>
    </div>
    
    <div class="dashboard-card">
      <h3>Add New {{itemName}}</h3>
      <form (ngSubmit)="addItem()">
        <div class="form-group">
          <label>Name</label>
          <input type="text" [(ngModel)]="newItem.name" name="name" required>
        </div>
        <div class="form-group">
          <label>Description</label>
          <input type="text" [(ngModel)]="newItem.description" name="description">
        </div>
        <button type="submit" class="btn btn-primary">
          <span class="material-icons">add</span>
          Add {{itemName}}
        </button>
      </form>
    </div>

    <div class="work-orders-grid">
      @for (item of items; track item.id) {
        <div class="dashboard-card">
          <h3>{{item.name}}</h3>
          <div class="work-order-details">
            <p>{{item.description}}</p>
          </div>
          <button class="btn btn-primary">
            <span class="material-icons">edit</span>
            Edit
          </button>
        </div>
      }
    </div>
  `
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