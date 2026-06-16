import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { SlideToggle } from 'crdx-components';
import { MassiveBenefitRowComponent } from '../../components/massive-benefit-row/massive-benefit-row';

export type MassiveOfferBenefit = {
  text: string;
  icon: string;
  color: string;
};

export type MassiveCardImageField = {
  label: string;
  placeholder: string;
  hint: string;
  checked: boolean;
};

@Component({
  selector: 'app-massive-offers-tab',
  standalone: true,
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    SlideToggle,
    // eslint-disable-next-line @angular-eslint/no-unused-standalone-imports
    MassiveBenefitRowComponent,
  ],
  templateUrl: './massive-offers-tab.html',
  styleUrl: './massive-offers-tab.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MassiveOffersTabComponent {
  readonly packageBenefits = input<MassiveOfferBenefit[]>([]);
  readonly cardImageFields = input<MassiveCardImageField[]>([]);
}

