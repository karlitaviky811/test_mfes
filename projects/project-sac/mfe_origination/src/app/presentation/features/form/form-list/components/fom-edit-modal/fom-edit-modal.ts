import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { DomSanitizer } from '@angular/platform-browser';
import { FooterFlowStore, LibTextFieldComponent } from 'crdx-components';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-fom-edit-modal',
  standalone: true,
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatSelectModule,
    MatCheckboxModule,
    ReactiveFormsModule,
    LibTextFieldComponent,
    TranslateModule,
  ],
  templateUrl: `form-edit-modal.html`,
  styleUrl: './form-edit-modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormEditModal {
  private readonly fb = new FormBuilder();
  private readonly iconRegistry = inject(MatIconRegistry);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly footerFlowStore = inject(FooterFlowStore);

  constructor() {
    this.iconRegistry.addSvgIcon(
      'picture',
      this.sanitizer.bypassSecurityTrustResourceUrl('/assets/icons/picture.svg')
    );
  }

  readonly cardImageItems = signal([
      {
        name: 'Bienvenida.gif',
        fileName: '#FFFFFF',
        color: '#FFFFFF',
        hint: 'Dimensiones: 375 x 400',
      },
    ]
  );

  readonly editForm = this.fb.nonNullable.group({
    imageName: this.cardImageItems()[0]?.name ?? '',
    imageColor: this.cardImageItems()[0]?.fileName ?? '',
    description: 'Tu camino a finanzas más accesibles. Es fácil, seguro y rápido. ¡Lográ tu Credix!',
  });

  readonly currentStep = this.footerFlowStore.currentStep;
  readonly totalSteps = this.footerFlowStore.totalSteps;
 }
