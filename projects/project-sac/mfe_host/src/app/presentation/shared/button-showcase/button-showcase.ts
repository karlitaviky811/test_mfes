import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import {
  LibButtonShape,
  LibButtonSize,
  LibButtonVariant,
} from 'crdx-components';
import { LibButtonComponent } from 'crdx-components';

const VARIANT_ICON_MAP: Record<LibButtonVariant, string> = {
  filled: 'add-circle-filled',
  tonal: 'add-circle-tonal',
  outlined: 'add-circle-outlined',
  elevated: 'add-circle-elevated',
  text: 'add-circle-text',
};

@Component({
  selector: 'app-button-showcase',
  standalone: true,
  imports: [LibButtonComponent, MatIconModule],
  templateUrl: './button-showcase.html',
  styleUrl: './button-showcase.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonShowcaseComponent {
  readonly variants: LibButtonVariant[] = [
    'filled',
    'tonal',
    'outlined',
    'text',
    'elevated',
  ];

  readonly sizes: LibButtonSize[] = [
    'xsmall',
    'small',
    'medium',
    'large',
    'xlarge',
  ];

  readonly shapes: LibButtonShape[] = ['round', 'square'];

  iconForVariant(variant: LibButtonVariant): string {
    return VARIANT_ICON_MAP[variant];
  }
}
