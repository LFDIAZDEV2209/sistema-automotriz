import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-work-orders',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="header">
      <h1>Work Orders</h1>
    </div>
    
    <div class="work-orders-container">
      <div class="filters">
        <div class="form-group">
          <label>Filter Status</label>
          <select (change)="filterOrders($event)">
            <option value="all">All Orders</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      <div class="work-orders-grid">
        @for (order of filteredOrders; track order.id) {
          <div class="dashboard-card work-order-card">
            <div class="work-order-header">
              <h3>Order #{{order.id}}</h3>
              <span class="status" [class]="'status-' + order.status.toLowerCase()">
                {{order.status}}
              </span>
            </div>
            <div class="work-order-details">
              <p><strong>Customer:</strong> {{order.customer}}</p>
              <p><strong>Vehicle:</strong> {{order.vehicle}}</p>
              <p><strong>Service:</strong> {{order.service}}</p>
              <p><strong>Date:</strong> {{order.date}}</p>
            </div>
            <button class="btn btn-primary">
              <span class="material-icons">edit</span>
              Update Status
            </button>
          </div>
        }
      </div>
    </div>
  `
})
export class WorkOrdersComponent {
  orders = [
    {
      id: 1,
      customer: 'John Doe',
      vehicle: '2020 Toyota Camry',
      service: 'Oil Change',
      status: 'Active',
      date: '2025-05-15'
    },
    {
      id: 2,
      customer: 'Jane Smith',
      vehicle: '2019 Honda Civic',
      service: 'Brake Repair',
      status: 'Pending',
      date: '2025-05-16'
    },
    {
      id: 3,
      customer: 'Bob Johnson',
      vehicle: '2021 Ford F-150',
      service: 'Tire Rotation',
      status: 'Completed',
      date: '2025-05-14'
    }
  ];

  filteredOrders = this.orders;

  filterOrders(event: Event) {
    const status = (event.target as HTMLSelectElement).value;
    this.filteredOrders = status === 'all' 
      ? this.orders 
      : this.orders.filter(order => order.status.toLowerCase() === status);
  }
}