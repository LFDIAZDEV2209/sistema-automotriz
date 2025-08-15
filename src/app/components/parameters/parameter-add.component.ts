import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ParameterType } from '../../interfaces/parameter.interface';
import { ParameterService } from '../../services/parameter.service';

@Component({
  selector: 'app-parameter-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="header">
      <h1>
        <span class="material-icons">{{parameterType?.icon}}</span>
        Add {{(parameterType?.title ?? '').slice(0, -1)}}
      </h1>
    </div>
    
    <div class="dashboard-card">
      <form (ngSubmit)="addParameter()">
        <div class="form-group">
          <label>Name</label>
          <input type="text" [(ngModel)]="newParameter.name" name="name" required>
        </div>
        <div class="form-group">
          <label>Description</label>
          <input type="text" [(ngModel)]="newParameter.description" name="description">
        </div>
        <div class="button-group">
          <button type="submit" class="btn btn-primary">
            <span class="material-icons">save</span>
            Save
          </button>
          <button type="button" class="btn btn-secondary" (click)="cancel()">
            <span class="material-icons">close</span>
            Cancel
          </button>
        </div>
      </form>
    </div>
  `
})
export class ParameterAddComponent implements OnInit {
  parameterType: ParameterType | null = null;
  newParameter = {
    name: '',
    description: '',
    active: true
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private parameterService: ParameterService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const type = params['type'];
      this.parameterType = this.parameterService.getParameterType(type);
    });
  }

  addParameter() {
    if (this.parameterType) {
      this.parameterService.addParameter(
        this.parameterType.type,
        this.newParameter
      );
      this.router.navigate(['/parameters', this.parameterType.type]);
    }
  }

  cancel() {
    if (this.parameterType) {
      this.router.navigate(['/parameters', this.parameterType.type]);
    }
  }
}