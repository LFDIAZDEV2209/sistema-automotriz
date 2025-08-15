import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { App } from './app/app.component';
import { AuthGuard } from './app/guards/auth.guard';
import { LoginComponent } from './app/components/auth/login/login.component';
import { RegisterComponent } from './app/components/auth/register/register.component';
import { ProfileComponent } from './app/components/auth/profile/profile.component';
import { DashboardComponent } from './app/components/dashboard/dashboard.component';
import { WorkOrdersComponent } from './app/components/work-orders/work-orders/work-orders.component';
import { ClientsComponent } from './app/components/clients/clients/clients.component';
import { AddClientComponent } from './app/components/clients/add-client/add-client.component';
import { VehiclesComponent } from './app/components/vehicles/vehicles.component';
import { ParameterListComponent } from './app/components/parameters/parameter-list/parameter-list.component';
import { ParameterAddComponent } from './app/components/parameters/parameter-add/parameter-add.component';
import { CustomersMenuComponent } from './app/components/customers/customers-menu.component';
import { ParametersMenuComponent } from './app/components/parameters/parameters-menu/parameters-menu.component';
import { InventoryMenuComponent } from './app/components/inventory/inventory-menu/inventory-menu.component';
import { InventoryMovementsMenuComponent } from './app/components/inventory/inventory-movements-menu/inventory-movements-menu.component';
import { WorkOrdersMenuComponent } from './app/components/work-orders/work-orders-menu/work-orders-menu.component';
import { EmployeesMenuComponent } from './app/components/employees/employees-menu/employees-menu.component';
import { AddEmployeeComponent } from './app/components/employees/add-employee/add-employee.component';
import { ServicesMenuComponent } from './app/components/services/services-menu.component';
import { ReportsMenuComponent } from './app/components/reports/reports-menu.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { 
    path: '', 
    canActivate: [AuthGuard],
    children: [
      { path: '', component: DashboardComponent },
      { path: 'profile', component: ProfileComponent },
      { path: 'work-orders', component: WorkOrdersMenuComponent },
      { path: 'work-orders/list', component: WorkOrdersComponent },
      { path: 'services', component: ServicesMenuComponent },
      { path: 'customers', component: CustomersMenuComponent },
      { path: 'clients', component: ClientsComponent },
      { path: 'clients/add', component: AddClientComponent },
      { path: 'clients/:id/vehicles', component: VehiclesComponent },
      { path: 'inventory', component: InventoryMenuComponent },
      { path: 'inventory/movements', component: InventoryMovementsMenuComponent },
      { path: 'employees', component: EmployeesMenuComponent },
      { path: 'employees/add', component: AddEmployeeComponent },
      { path: 'reports', component: ReportsMenuComponent },
      { path: 'parameters', component: ParametersMenuComponent },
      { path: 'parameters/:type', component: ParameterListComponent },
      { path: 'parameters/:type/add', component: ParameterAddComponent }
    ]
  }
];

bootstrapApplication(App, {
  providers: [
    importProvidersFrom(RouterModule.forRoot(routes))
  ]
});