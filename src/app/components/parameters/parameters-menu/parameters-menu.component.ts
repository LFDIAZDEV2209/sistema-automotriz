import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ParameterService } from '../../../services/parameter.service';
import { ParameterType } from '../../../interfaces/parameter.interface';

@Component({
  selector: 'app-parameters-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './parameters-menu.component.html',
  styleUrl: './parameters-menu.component.scss'
})
export class ParametersMenuComponent {
  parameterTypes: ParameterType[] = [];

  constructor(private parameterService: ParameterService) {
    this.parameterTypes = Object.values(this.parameterService['parameterTypes']);
  }
}
