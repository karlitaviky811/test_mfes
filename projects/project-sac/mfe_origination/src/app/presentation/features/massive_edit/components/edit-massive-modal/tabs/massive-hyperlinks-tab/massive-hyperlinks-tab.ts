import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FormControl } from '@angular/forms';
import { LibTextFieldComponent } from 'crdx-components';

export type MassiveHyperlinkField = {
  title: string;
  label: string;
  placeholder: string;
};

@Component({
  selector: 'app-massive-hyperlinks-tab',
  standalone: true,
  imports: [CommonModule, LibTextFieldComponent],
  templateUrl: './massive-hyperlinks-tab.html',
  styleUrl: './massive-hyperlinks-tab.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MassiveHyperlinksTabComponent {
  readonly fields = input<MassiveHyperlinkField[]>([]);

  private readonly controls = new Map<string, FormControl<string>>();

  controlFor(field: MassiveHyperlinkField): FormControl<string> {
    const key = field.title;
    const existing = this.controls.get(key);
    if (existing) return existing;

    const control = new FormControl(field.placeholder, { nonNullable: true });
    this.controls.set(key, control);
    return control;
  }
}

