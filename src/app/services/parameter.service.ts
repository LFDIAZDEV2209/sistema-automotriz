import { Injectable } from '@angular/core';
import { Parameter, ParameterType } from '../interfaces/parameter.interface';

@Injectable({
  providedIn: 'root'
})
export class ParameterService {
  private parameterTypes: { [key: string]: ParameterType } = {
    brands: { type: 'brands', title: 'Vehicle Brands', icon: 'directions_car' },
    countries: { type: 'countries', title: 'Countries', icon: 'public' },
    cities: { type: 'cities', title: 'Cities', icon: 'location_city' },
    departments: { type: 'departments', title: 'Departments', icon: 'business' },
    'customer-types': { type: 'customer-types', title: 'Customer Types', icon: 'group' },
    'service-types': { type: 'service-types', title: 'Service Types', icon: 'build' },
    'payment-types': { type: 'payment-types', title: 'Payment Types', icon: 'payment' },
    'order-statuses': { type: 'order-statuses', title: 'Work Order Statuses', icon: 'assignment' }
  };

  private parameters: { [key: string]: Parameter[] } = {
    brands: [],
    countries: [],
    cities: [],
    departments: [],
    'customer-types': [],
    'service-types': [],
    'payment-types': [],
    'order-statuses': []
  };

  getParameterType(type: string): ParameterType {
    return this.parameterTypes[type];
  }

  getParameters(type: string): Parameter[] {
    return this.parameters[type];
  }

  addParameter(type: string, parameter: Omit<Parameter, 'id'>): Parameter {
    const newParameter = {
      ...parameter,
      id: this.parameters[type].length + 1,
      active: true
    };
    this.parameters[type].push(newParameter);
    return newParameter;
  }

  updateParameter(type: string, parameter: Parameter): Parameter {
    const index = this.parameters[type].findIndex(p => p.id === parameter.id);
    if (index !== -1) {
      this.parameters[type][index] = parameter;
      return parameter;
    }
    throw new Error('Parameter not found');
  }

  deleteParameter(type: string, id: number): void {
    const parameter = this.parameters[type].find(p => p.id === id);
    if (parameter) {
      parameter.active = false;
    }
  }
}