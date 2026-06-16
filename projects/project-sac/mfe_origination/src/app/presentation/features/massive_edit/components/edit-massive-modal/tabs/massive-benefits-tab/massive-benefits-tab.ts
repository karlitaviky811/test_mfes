import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { LibButtonComponent } from 'crdx-components';
import { MassiveBenefitRowComponent } from '../../components/massive-benefit-row/massive-benefit-row';

export type MassiveBenefitsSection = {
  title: string;
  items: string[];
};

@Component({
  selector: 'app-massive-benefits-tab',
  standalone: true,
  imports: [CommonModule, LibButtonComponent, MassiveBenefitRowComponent],
  templateUrl: './massive-benefits-tab.html',
  styleUrl: './massive-benefits-tab.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MassiveBenefitsTabComponent {
  readonly sections = input<MassiveBenefitsSection[]>([]);
  readonly icon = input<string>('success_check_icon_black');
  readonly iconColor = input<string | null>(null);
  readonly addedItems = signal<string[]>([]);

  getItems(section: MassiveBenefitsSection, sectionIndex: number): string[] {
    if (sectionIndex !== 0) return section.items;
    return [...section.items, ...this.addedItems()];
  }

  onAddBenefit(): void {
    const baseItems = this.sections()[0]?.items.length ?? 0;
    const currentAdded = this.addedItems();
    if (baseItems + currentAdded.length >= 5) return;

    this.addedItems.set([...currentAdded, 'Escribir']);
  }
}

