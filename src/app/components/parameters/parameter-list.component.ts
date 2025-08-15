import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Parameter, ParameterType } from '../../interfaces/parameter.interface';
import { ParameterService } from '../../services/parameter.service';

@Component({
  selector: 'app-parameter-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="header">
      <h1>
        <span class="material-icons">{{parameterType?.icon}}</span>
        {{parameterType?.title}}
      </h1>
      <button class="btn btn-primary" (click)="addNew()">
        <span class="material-icons">add</span>
        Add New
      </button>
    </div>

    <div class="work-orders-grid">
      @for (parameter of parameters; track parameter.id) {
        @if (parameter.active) {
          <div class="dashboard-card">
            <div class="work-order-header">
              <h3>{{parameter.name}}</h3>
            </div>
            <div class="work-order-details">
              <p>{{parameter.description}}</p>
            </div>
            <div class="button-group">
              <button class="btn btn-primary" (click)="editParameter(parameter)">
                <span class="material-icons">edit</span>
                Edit
              </button>
              <button class="btn btn-danger" (click)="deleteParameter(parameter.id)">
                <span class="material-icons">delete</span>
                Delete
              </button>
            </div>
          </div>
        }
      }
    </div>

    @if (editingParameter) {
      <div class="modal">
        <div class="modal-content">
          <h3>Edit {{(parameterType?.title ?? '').slice(0, -1)}}</h3>
          <form (ngSubmit)="updateParameter()">
            <div class="form-group">
              <label>Name</label>
              <input type="text" [(ngModel)]="editingParameter.name" name="name" required>
            </div>
            <div class="form-group">
              <label>Description</label>
              <input type="text" [(ngModel)]="editingParameter.description" name="description">
            </div>
            <div class="button-group">
              <button type="submit" class="btn btn-primary">
                <span class="material-icons">save</span>
                Save
              </button>
              <button type="button" class="btn btn-secondary" (click)="cancelEdit()">
                <span class="material-icons">close</span>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    }
  `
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