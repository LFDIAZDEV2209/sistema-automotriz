import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ParameterService } from '../../services/parameter.service';
import { ParameterType } from '../../interfaces/parameter.interface';

@Component({
  selector: 'app-parameters-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="header">
      <h1>
        <span class="material-icons">settings</span>
        Parameters
      </h1>
    </div>

    <div class="dashboard-grid" style="grid-template-columns: repeat(2, 1fr);">
      @for (paramType of parameterTypes; track paramType.type) {
        <div class="dashboard-card" [routerLink]="['/parameters', paramType.type]" routerLinkActive="active">
          <h3>
            <span class="material-icons">{{paramType.icon}}</span>
            {{paramType.title}}
          </h3>
        </div>
      }
    </div>
  `
})
export class ParametersMenuComponent {
  parameterTypes: ParameterType[] = [];

  constructor(private parameterService: ParameterService) {
    this.parameterTypes = Object.values(this.parameterService['parameterTypes']);
  }
}