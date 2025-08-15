import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-work-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './work-orders.component.html',
  styleUrl: './work-orders.component.scss'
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
