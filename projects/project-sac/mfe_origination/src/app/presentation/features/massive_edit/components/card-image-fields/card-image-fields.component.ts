import { Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';
import { LibTextFieldComponent } from 'crdx-components';

export interface CardImageTextField {
  label: string;
  placeholder: string;
  hint?: string;
}

export interface CardImageItem {
  title: string;
  fileField: CardImageTextField;
  rangeField: CardImageTextField;
  backgroundField: CardImageTextField & { color: string };
}

@Component({
  selector: 'app-card-image-fields',
  standalone: true,
  imports: [LibTextFieldComponent],
  templateUrl: './card-image-fields.component.html',
  styleUrl: './card-image-fields.component.scss',
})
export class CardImageFieldsComponent {
  @Input({ required: true }) items: CardImageItem[] = [];

  private readonly controls = new Map<string, FormControl<string>>();
  private readonly selectedFiles = new Map<string, File>();

  controlFor(key: string, initialValue: string): FormControl<string> {
    const existing = this.controls.get(key);
    if (existing) return existing;

    const control = new FormControl(initialValue, { nonNullable: true });
    this.controls.set(key, control);
    return control;
  }

  onFileSelected(event: Event, controlKey: string): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    this.selectedFiles.set(controlKey, file);
    const control = this.controls.get(controlKey);
    if (control) {
      control.setValue(file.name);
    }
    input.value = '';
  }

  getSelectedFile(controlKey: string): File | undefined {
    return this.selectedFiles.get(controlKey);
  }
}
