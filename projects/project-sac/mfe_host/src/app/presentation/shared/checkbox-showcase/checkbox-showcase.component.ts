import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LibCheckboxShowcaseComponent } from 'crdx-components';

@Component({
  selector: 'app-checkbox-showcase',
  standalone: true,
  imports: [LibCheckboxShowcaseComponent],
  template: `
    <section class="app-checkbox-showcase">
      <h1 class="app-checkbox-showcase__title">Checkbox – Tokens Figma / Credix</h1>
      <lib-checkbox-showcase />
    </section>
  `,
  styleUrls: ['./checkbox-showcase.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckboxShowcaseComponent {}

