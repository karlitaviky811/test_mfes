import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { MatTabGroup, MatTab } from '@angular/material/tabs';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { SideModalStore } from 'crdx-components';
import { CardImageFieldsComponent } from '../card-image-fields/card-image-fields.component';
import { MassiveBenefitsTabComponent } from './tabs/massive-benefits-tab/massive-benefits-tab';
import { MassiveHyperlinksTabComponent } from './tabs/massive-hyperlinks-tab/massive-hyperlinks-tab';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-edit-massive-modal',
  standalone: true,
  imports: [
    MatTabGroup,
    MatTab,
    CardImageFieldsComponent,
    MassiveBenefitsTabComponent,
    MassiveHyperlinksTabComponent,
    TranslateModule
  ],
  templateUrl: './edit-massive-modal.html',
  styleUrl: './edit-massive-modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditMassiveModal implements OnInit{

  private readonly iconRegistry = inject(MatIconRegistry);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly sideModalStore = inject(SideModalStore);


  benefitSections = [
    {
      title: 'App MiCredix',
      items: [
        'Aceptada en comercios alrededor del mundo.',
        'Hasta 24 cuotas cero interés en comercios afiliados.',
        'Consultar sus movimientos.',
      ],
    },
  ];

  cardImageItems = [
    {
      title: 'Credix Clásica',
      fileField: {
        label: 'Imagen',
        placeholder: 'CredixRoja.jpeg',
        hint: 'Dimensiones: 375 x 256 px',
      },
      rangeField: {
        label: 'Rango',
        placeholder: '₡50.000-₡99.999',
        hint: '',
      },
      backgroundField: {
        label: 'Fondo responsive',
        placeholder: '#FFFFFF',
        hint: '',
        color: '#FFFFFF',
      },
    },
    {
      title: 'Credix Gold',
      fileField: {
        label: 'Imagen',
        placeholder: 'CredixGold.jpeg',
        hint: 'Dimensiones: 375 x 256 px',
      },
      rangeField: {
        label: 'Rango',
        placeholder: '₡100.000-₡149.999',
        hint: '',
      },
      backgroundField: {
        label: 'Fondo responsive',
        placeholder: '#FFFFFF',
        hint: '',
        color: '#FFFFFF',
      },
    },
    {
      title: 'Credix Platinum',
      fileField: {
        label: 'Imagen',
        placeholder: 'CredixPlatinum.jpeg',
        hint: 'Dimensiones: 375 x 256 px',
      },
      rangeField: {
        label: 'Rango',
        placeholder: '₡150.000-₡199.999',
        hint: '',
      },
      backgroundField: {
        label: 'Fondo responsive',
        placeholder: '#FFFFFF',
        hint: '',
        color: '#FFFFFF',
      },
    },
    {
      title: 'Credix Infinite',
      fileField: {
        label: 'Imagen',
        placeholder: 'CredixInfinite.jpeg',
        hint: 'Dimensiones: 375 x 256 px',
      },
      rangeField: {
        label: 'Rango',
        placeholder: '₡200.000-₡300.000',
        hint: '',
      },
      backgroundField: {
        label: 'Fondo responsive',
        placeholder: '#FFFFFF',
        hint: '',
        color: '#FFFFFF',
      },
    },
  ];

  hyperlinkFields = [
    {
      title: 'Términos y condiciones',
      label: 'URL',
      placeholder: 'www.terminosycondiciones.credix.con',
    },
    {
      title: 'Consentimiento informado',
      label: 'URL',
      placeholder: 'www.consentimientoinformado.credix.con',
    },
    {
      title: 'CIC',
      label: 'URL',
      placeholder: 'www.cic.credix.con',
    },
    {
      title: 'Reglamento',
      label: 'URL',
      placeholder: 'www.reglamento.credix.con',
    },
  ];


  ngOnInit(): void {
    this.iconRegistry.addSvgIcon(
      'delete',
      this.sanitizer.bypassSecurityTrustResourceUrl('assets/icons/delete.svg')
    );
    this.iconRegistry.addSvgIcon(
      'success_check_icon_black',
      this.sanitizer.bypassSecurityTrustResourceUrl('assets/icons/success_check_icon_black.svg')
    );
    this.iconRegistry.addSvgIcon(
      'info',
      this.sanitizer.bypassSecurityTrustResourceUrl('assets/icons/info.svg')
    );
    this.iconRegistry.addSvgIcon(
      'success-check',
      this.sanitizer.bypassSecurityTrustResourceUrl('assets/icons/success-check_icon.svg')
    );
    this.iconRegistry.addSvgIcon(
      'new-card',
      this.sanitizer.bypassSecurityTrustResourceUrl('assets/icons/new-card.svg')
    );
  }

  cancel(): void {
    this.sideModalStore.closeSideModal();
  }

  save(): void {
    this.sideModalStore.closeSideModal({ saved: true });
  }
 }
