import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import {
  LibIconButtonComponent,
  LibIconButtonSize,
  LibIconButtonVariant,
  LibIconButtonShape,
} from 'crdx-components';

export type IconButtonShowcaseState = 'pressed' | 'focused' | 'hover' | 'enabled' | 'disabled';

export interface IconButtonDesign {
  figmaUrl: string;
  label: string;
  variant: LibIconButtonVariant;
  toggle: boolean;
  selected?: boolean;
}

const FIGMA_BASE = 'https://www.figma.com/design/ZHEyQUi8yPpwV73OAV0VUC/Tokens?node-id=';

@Component({
  selector: 'app-icon-button-showcase',
  standalone: true,
  imports: [LibIconButtonComponent, MatIconModule],
  templateUrl: './icon-button-showcase.component.html',
  styleUrl: './icon-button-showcase.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconButtonShowcaseComponent {
  designToggleState: Record<string, boolean> = {};

  toggleState: Record<'standard' | 'filled' | 'outlined' | 'tonal', boolean> = {
    standard: false,
    filled: false,
    outlined: false,
    tonal: false,
  };

  readonly variants: LibIconButtonVariant[] = [
    'filled',
    'tonal',
    'outlined',
    'standard',
    'action',
  ];

  readonly sizes: LibIconButtonSize[] = [
    'xsmall',
    'small',
    'medium',
    'large',
    'xlarge',
  ];

  readonly shapes: LibIconButtonShape[] = ['round', 'square'];

  readonly states: IconButtonShowcaseState[] = [
    'pressed',
    'focused',
    'hover',
    'enabled',
    'disabled',
  ];

  readonly designs: IconButtonDesign[] = [
    { figmaUrl: FIGMA_BASE + '396-15107&m=dev', label: '1. Standard', variant: 'standard', toggle: false },
    { figmaUrl: FIGMA_BASE + '845-11569&m=dev', label: '2. Filled', variant: 'filled', toggle: false },
    { figmaUrl: FIGMA_BASE + '396-17126&m=dev', label: '3. Tonal', variant: 'tonal', toggle: false },
    { figmaUrl: FIGMA_BASE + '396-18747&m=dev', label: '4. Outlined', variant: 'outlined', toggle: false },
    { figmaUrl: FIGMA_BASE + '396-21788&m=dev', label: '5. Action', variant: 'action', toggle: false },
    { figmaUrl: FIGMA_BASE + '396-21988&m=dev', label: '6. Standard Toggle', variant: 'standard', toggle: true, selected: false },
    { figmaUrl: FIGMA_BASE + '396-15768&m=dev', label: '7. Filled Toggle', variant: 'filled', toggle: true, selected: false },
    { figmaUrl: FIGMA_BASE + '396-16429&m=dev', label: '8. Outlined Toggle', variant: 'outlined', toggle: true, selected: false },
    { figmaUrl: FIGMA_BASE + '396-14446&m=dev', label: '9. Tonal Toggle', variant: 'tonal', toggle: true, selected: false },
  ];

  isDesignSelected(design: IconButtonDesign): boolean {
    return this.designToggleState[design.figmaUrl] ?? !!design.selected;
  }

  toggleDesignSelection(design: IconButtonDesign): void {
    if (!design.toggle) {
      return;
    }

    this.designToggleState[design.figmaUrl] = !this.isDesignSelected(design);
  }

  toggleSelection(variant: 'standard' | 'filled' | 'outlined' | 'tonal'): void {
    this.toggleState[variant] = !this.toggleState[variant];
  }
}
