import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {
  FooterFlowStore,
  LibIconButtonComponent,
  LibSelectFieldComponent,
  LibTextFieldComponent,
} from 'crdx-components';
import { FormMassiveCreateFlowStore } from './form-massive-create-flow.store';

interface SelectOption {
  value: string;
  label: string;
}

interface MassiveSelectorField {
  key: string;
  label: string;
  placeholder: string;
  options: SelectOption[];
}

@Component({
  selector: 'app-form-massive-create-modal',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    LibIconButtonComponent,
    LibSelectFieldComponent,
    LibTextFieldComponent,
  ],
  templateUrl: './form-massive-create-modal.html',
  styleUrl: './form-massive-create-modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormMassiveCreateModal {
  private readonly destroyRef = inject(DestroyRef);
  private readonly footerFlowStore = inject(FooterFlowStore);
  private readonly flowState = inject(FormMassiveCreateFlowStore);
  readonly previewWideSrc = '/assets/images/preview-form.jpg';
  readonly previewNarrowSrc = '/assets/images/preview-form.jpg';

  readonly currentStep = this.footerFlowStore.currentStep;
  readonly totalSteps = this.footerFlowStore.totalSteps;
  readonly categoryControl = new FormControl<string | null>(null);
  readonly fileControl = new FormControl('', { nonNullable: true });
  readonly gifControl = new FormControl('', { nonNullable: true });
  readonly backgroundControl = new FormControl('#FFFFFF', { nonNullable: true });
  readonly descriptionControl = new FormControl('Tu camino a finanzas más accesibles. Es fácil, seguro y rápido. ¡Lográ tu Credix!', { nonNullable: true });
  readonly selectedCategory = signal('');
  readonly selectedGifUrl = signal('');

  readonly steps = [
    { label: 'Trazabilidad del formulario', content: 'step1' },
    { label: 'Contenido del formulario', content: 'step2' },
  ];

  readonly categoryOptions: SelectOption[] = [
    { value: 'pdv', label: 'PDV' },
    { value: 'comercio', label: 'Comercio' },
    { value: 'origen', label: 'Origen' },
  ];

  readonly selectorFieldsByCategory: Record<string, MassiveSelectorField[]> = {
    pdv: [
      { key: 'channel', label: 'Canal', placeholder: 'Sucursal', options: this.getCommonOptions('Sucursal', 'Ecommerce', 'Call center') },
      { key: 'origin', label: 'Origen', placeholder: 'EPA', options: this.getCommonOptions('EPA', 'App', 'Web') },
      { key: 'commerce', label: 'Comercio', placeholder: 'EPA', options: this.getCommonOptions('EPA', 'Walmart', 'Maxi Pali') },
      { key: 'commercePrisma', label: 'Comercio PRISMA', placeholder: 'EPA (2587469)', options: this.getCommonOptions('EPA (2587469)', 'Walmart (4567821)', 'Maxi Pali (7564891)') },
      { key: 'pdv', label: 'PDV', placeholder: 'Escazu', options: this.getCommonOptions('Escazu', 'Paseo Colon', 'Curridabat') },
      { key: 'pdvPrisma', label: 'PDV PRISMA', placeholder: 'Escazu (5587412)', options: this.getCommonOptions('Escazu (5587412)', 'Paseo Colon (8741256)', 'Curridabat (4587963)') },
      { key: 'medium', label: 'Medio', placeholder: 'Pasillo', options: this.getCommonOptions('Pasillo', 'Caja', 'Kiosko') },
      { key: 'commission', label: 'Comision', placeholder: 'No', options: this.getCommonOptions('No', 'Si', 'Variable') },
      { key: 'area', label: 'Area', placeholder: 'Sin definir', options: this.getCommonOptions('Sin definir', 'Area Norte', 'Area Sur') },
      { key: 'department', label: 'Departamento', placeholder: 'Sin definir', options: this.getCommonOptions('Sin definir', 'Ventas', 'Operaciones') },
    ],
    comercio: [
      { key: 'channel', label: 'Canal', placeholder: 'Sucursal', options: this.getCommonOptions('Sucursal', 'Web', 'App') },
      { key: 'origin', label: 'Origen', placeholder: 'EPA', options: this.getCommonOptions('EPA', 'Landing', 'Referido') },
      { key: 'commerce', label: 'Comercio', placeholder: 'EPA', options: this.getCommonOptions('EPA', 'Walmart', 'Maxi Pali') },
      { key: 'commercePrisma', label: 'Comercio PRISMA', placeholder: 'EPA (2587469)', options: this.getCommonOptions('EPA (2587469)', 'Walmart (4567821)', 'Maxi Pali (7564891)') },
    ],
    origen: [
      { key: 'origin', label: 'Origen', placeholder: 'EPA', options: this.getCommonOptions('EPA', 'App', 'Web') },
      { key: 'medium', label: 'Medio', placeholder: 'Pasillo', options: this.getCommonOptions('Pasillo', 'Caja', 'Kiosko') },
      { key: 'area', label: 'Area', placeholder: 'Sin definir', options: this.getCommonOptions('Sin definir', 'Area Norte', 'Area Sur') },
    ],
  };

  readonly visibleSelectors = computed(() => this.selectorFieldsByCategory[this.selectedCategory()] ?? []);
  private readonly selectorsMap = new Map<string, FormControl<string | null>>();
  private currentGifObjectUrl = '';

  constructor() {
    this.flowState.reset();

    this.categoryControl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((value) => {
      this.selectedCategory.set(value ?? '');
      this.ensureControlsForCategory(value ?? '');
      this.updateStep1Validity();
    });

    this.fileControl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.updateStep1Validity();
    });

    this.gifControl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.updateStep2Validity();
    });

    this.backgroundControl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.updateStep2Validity();
    });

    this.descriptionControl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.updateStep2Validity();
    });
  }

  controlForSelector(fieldKey: string): FormControl<string | null> {
    const existing = this.selectorsMap.get(fieldKey);
    if (existing) {
      return existing;
    }

    const control = new FormControl<string | null>(null);
    control.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.updateStep1Validity();
    });
    this.selectorsMap.set(fieldKey, control);
    return control;
  }

  onImportFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.fileControl.setValue(file?.name ?? '');
    this.updateStep1Validity();
  }

  clearImportFile(input: HTMLInputElement, event?: Event): void {
    event?.stopPropagation();
    this.fileControl.setValue('');
    input.value = '';
    this.updateStep1Validity();
  }

  onGifFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.gifControl.setValue(file?.name ?? '');
    this.revokeGifPreview();

    if (file) {
      const objectUrl = URL.createObjectURL(file);
      this.currentGifObjectUrl = objectUrl;
      this.selectedGifUrl.set(objectUrl);
    } else {
      this.selectedGifUrl.set('');
    }

    this.updateStep2Validity();
  }

  clearGifFile(input: HTMLInputElement, event?: Event): void {
    event?.stopPropagation();
    this.gifControl.setValue('');
    input.value = '';
    this.revokeGifPreview();
    this.selectedGifUrl.set('');
    this.updateStep2Validity();
  }

  private ensureControlsForCategory(category: string): void {
    const fields = this.selectorFieldsByCategory[category] ?? [];
    for (const field of fields) {
      this.controlForSelector(field.key);
    }
  }

  private updateStep1Validity(): void {
    const category = this.selectedCategory();
    if (!category) {
      this.flowState.setStep1Valid(false);
      return;
    }

    const fields = this.selectorFieldsByCategory[category] ?? [];
    const allSelectorsComplete = fields.every((field) => {
      const control = this.controlForSelector(field.key);
      return !!control.value;
    });
    const hasFile = !!this.fileControl.value?.trim();

    this.flowState.setStep1Valid(allSelectorsComplete && hasFile);
    this.flowState.setBatchSize(32);
  }

  private updateStep2Validity(): void {
    const hasGif = !!this.gifControl.value.trim();
    const hasBackground = !!this.backgroundControl.value.trim();
    const hasDescription = !!this.descriptionControl.value.trim();

    this.flowState.setStep2Valid(hasGif && hasBackground && hasDescription);
  }

  private getCommonOptions(...labels: string[]): SelectOption[] {
    return labels.map((label) => ({
      value: label.toLowerCase().replace(/\s+/g, '-'),
      label,
    }));
  }

  hasImportFile(): boolean {
    return !!this.fileControl.value?.trim();
  }

  hasGifFile(): boolean {
    return !!this.gifControl.value?.trim();
  }

  private revokeGifPreview(): void {
    if (this.currentGifObjectUrl) {
      URL.revokeObjectURL(this.currentGifObjectUrl);
      this.currentGifObjectUrl = '';
    }
  }
}
