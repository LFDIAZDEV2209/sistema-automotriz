import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ParameterType } from '../../../interfaces/parameter.interface';
import { ParameterService } from '../../../services/parameter.service';

@Component({
  selector: 'app-parameter-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './parameter-add.component.html',
  styleUrl: './parameter-add.component.scss'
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
