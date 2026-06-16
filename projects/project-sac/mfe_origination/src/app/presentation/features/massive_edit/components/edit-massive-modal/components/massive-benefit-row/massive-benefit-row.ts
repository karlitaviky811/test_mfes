import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, effect, input } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIcon } from '@angular/material/icon';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { LibIconButtonComponent } from 'crdx-components';

@Component({
  selector: 'app-massive-benefit-row',
  standalone: true,
  imports: [CommonModule, MatIcon, MatFormFieldModule, MatInputModule, ReactiveFormsModule, LibIconButtonComponent],
  templateUrl: './massive-benefit-row.html',
  styleUrl: './massive-benefit-row.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MassiveBenefitRowComponent {
  readonly value = input<string>('');
  readonly placeholder = input<string>('Beneficio');
  readonly icon = input<string>('success_check_icon_black');
  readonly iconColor = input<string | null>(null);
  readonly textColor = input<string | null>(null);
  readonly fieldControl = new FormControl('', { nonNullable: true });

  constructor() {
    effect(() => {
      this.fieldControl.setValue(this.value(), { emitEvent: false });
    });
  }
}

