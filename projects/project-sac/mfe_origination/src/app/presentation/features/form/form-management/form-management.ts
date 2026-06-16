import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-form-management',
  imports: [RouterOutlet, FormsModule, ReactiveFormsModule],
  template: `
  <router-outlet></router-outlet>
  `,
  styleUrl: './form-management.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormManagement { }
