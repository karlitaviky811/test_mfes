import { ChangeDetectionStrategy, Component, inject, OnDestroy, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  FooterFlowStore,
  LibSelectFieldComponent,
  LibTextFieldComponent,
} from 'crdx-components';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
interface SelectOption {
  value: string;
  label: string;
}

interface TraceabilitySelectField {
  key: string;
  label: string;
  placeholder: string;
}

export const FORM_CREATE_STEPS_DATA = {
  FORM: 'form',
  CHANNELS: 'channels',
  ORIGINS: 'origins',
  EXTRA: 'extra',
  MEDIA: 'media',
} ;

@Component({
  selector: 'app-form-create-modal',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TranslateModule,
    LibSelectFieldComponent,
    LibTextFieldComponent,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: './form-create-modal.html',
  styleUrl: './form-create-modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormCreateModal implements OnDestroy {
  private readonly footerFlowStore = inject(FooterFlowStore);
  readonly previewWideSrc = '/assets/images/preview-form.jpg';
  readonly previewNarrowSrc = '/assets/images/preview-form.jpg';
  readonly selectedPreviewSrc = signal<string | null>(null);
  private currentPreviewObjectUrl: string | null = null;

  readonly currentStep = this.footerFlowStore.currentStep;
  readonly totalSteps = this.footerFlowStore.totalSteps;
  readonly stepsData = FORM_CREATE_STEPS_DATA;
  readonly fieldOptions: Record<string, SelectOption[]> = {
    channel: [
      { value: 'canal-01', label: 'Canal 01' },
      { value: 'canal-02', label: 'Canal 02' },
      { value: 'canal-03', label: 'Canal 03' },
    ],
    origin: [
      { value: 'web', label: 'Web' },
      { value: 'sucursal', label: 'Sucursal' },
      { value: 'call-center', label: 'Call Center' },
    ],
    commerce: [
      { value: 'comercio-001', label: 'Comercio 001' },
      { value: 'comercio-002', label: 'Comercio 002' },
      { value: 'comercio-003', label: 'Comercio 003' },
    ],
    commercePrisma: [
      { value: 'prisma-a', label: 'Prisma A' },
      { value: 'prisma-b', label: 'Prisma B' },
      { value: 'prisma-c', label: 'Prisma C' },
    ],
    medium: [
      { value: 'email', label: 'Email' },
      { value: 'sms', label: 'SMS' },
      { value: 'whatsapp', label: 'WhatsApp' },
    ],
    commission: [
      { value: 'comision-1', label: 'Comision 1%' },
      { value: 'comision-2', label: 'Comision 2%' },
      { value: 'comision-3', label: 'Comision 3%' },
    ],
    area: [
      { value: 'norte', label: 'Norte' },
      { value: 'centro', label: 'Centro' },
      { value: 'sur', label: 'Sur' },
    ],
    department: [
      { value: 'ventas', label: 'Ventas' },
      { value: 'operaciones', label: 'Operaciones' },
      { value: 'administracion', label: 'Administracion' },
    ],
  };

  readonly traceabilityFields: TraceabilitySelectField[] = [
    { key: 'channel', label: 'Canal', placeholder: 'Canal' },
    { key: 'origin', label: 'Origen', placeholder: 'Origen' },
    { key: 'commerce', label: 'Comercio', placeholder: 'Comercio' },
    { key: 'commercePrisma', label: 'Comercio PRISMA', placeholder: 'Comercio PRISMA' },
    { key: 'medium', label: 'Medio', placeholder: 'Medio' },
    { key: 'commission', label: 'Comision', placeholder: 'Comision' },
    { key: 'area', label: 'Area', placeholder: 'Area' },
    { key: 'department', label: 'Departamento', placeholder: 'Departamento' },
  ];

  readonly cardImageItems = signal([
    {
      name: 'Bienvenida.gif',
      fileName: '#FFFFFF',
      color: '#FFFFFF',
      hint: 'Dimensiones: 375 x 400 px',
      fileControl: new FormControl('', { nonNullable: true }),
      colorControl: new FormControl('#FFFFFF', { nonNullable: true }),
    },
  ]
);
  readonly descriptionControl = new FormControl(
    'Tu camino a finanzas más accesibles. Es fácil, seguro y rápido. ¡Lográ tu Credix!',
    { nonNullable: true }
  );

  steps = [
    { label: 'Trazabilidad del formulario', content: 'user' },
    { label: 'Contenido del formulario', content: 'channels' },
  ];

 getFieldOptions(fieldKey: string): SelectOption[] {
  return this.fieldOptions[fieldKey] ?? [];
 }

  onCardFileSelected(
    item: { fileControl: FormControl<string> },
    event: Event
  ): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    item.fileControl.setValue(file?.name ?? '');

    if (this.currentPreviewObjectUrl) {
      URL.revokeObjectURL(this.currentPreviewObjectUrl);
      this.currentPreviewObjectUrl = null;
    }
    if (file) {
      this.currentPreviewObjectUrl = URL.createObjectURL(file);
      this.selectedPreviewSrc.set(this.currentPreviewObjectUrl);
    } else {
      this.selectedPreviewSrc.set(null);
    }
  }

  ngOnDestroy(): void {
    if (this.currentPreviewObjectUrl) {
      URL.revokeObjectURL(this.currentPreviewObjectUrl);
      this.currentPreviewObjectUrl = null;
    }
  }
}

