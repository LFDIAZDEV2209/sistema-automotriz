import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Parameter, ParameterType } from '../../../interfaces/parameter.interface';
import { ParameterService } from '../../../services/parameter.service';

@Component({
  selector: 'app-parameter-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './parameter-list.component.html',
  styleUrl: './parameter-list.component.scss'
})
export class ParameterListComponent implements OnInit {
  parameterType: ParameterType | null = null;
  parameters: Parameter[] = [];
  editingParameter: Parameter | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private parameterService: ParameterService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const type = params['type'];
      this.parameterType = this.parameterService.getParameterType(type);
      this.parameters = this.parameterService.getParameters(type);
    });
  }

  addNew() {
    if (this.parameterType) {
      this.router.navigate(['/parameters', this.parameterType.type, 'add']);
    }
  }

  editParameter(parameter: Parameter) {
    this.editingParameter = { ...parameter };
  }

  updateParameter() {
    if (this.editingParameter && this.parameterType) {
      const updated = this.parameterService.updateParameter(
        this.parameterType.type,
        this.editingParameter
      );
      const index = this.parameters.findIndex(p => p.id === updated.id);
      this.parameters[index] = updated;
      this.editingParameter = null;
    }
  }

  deleteParameter(id: number) {
    if (this.parameterType) {
      this.parameterService.deleteParameter(this.parameterType.type, id);
      this.parameters = [...this.parameters];
    }
  }

  cancelEdit() {
    this.editingParameter = null;
  }
}
