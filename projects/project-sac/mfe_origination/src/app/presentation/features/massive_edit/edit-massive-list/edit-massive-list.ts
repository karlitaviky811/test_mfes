import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  ConfirmModalStore,
  FooterComponent,
  LibButtonComponent,
  LibIconButtonComponent,
  SharedBreadcrumbComponent,
  SideModalStore,
  SlideToggle,
} from 'crdx-components';
import { TranslateModule } from '@ngx-translate/core';
import { MatIconModule } from '@angular/material/icon';
import { EditMassiveModal } from '../components/edit-massive-modal/edit-massive-modal';

@Component({
  selector: 'app-edit-massive-list',
  standalone: true,
  imports: [
    SharedBreadcrumbComponent,
    TranslateModule,
    MatIconModule,
    LibButtonComponent,
    SlideToggle,
    LibButtonComponent,
      LibIconButtonComponent,
  ],
  templateUrl: './edit-massive-list.html',
  styleUrl: './edit-massive-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditMassiveListComponent {
  private readonly router = inject(Router);
  private readonly sideModalStore = inject(SideModalStore);
  private readonly confirmModalStore = inject(ConfirmModalStore);

  protected readonly extraProduct = { name: 'Seguro PRF', selected: true };

  protected readonly benefitSections = [
    {
      title: 'App MiCredix',
      items: [
        'Ampliar el plazo de sus compras.',
        'Revisar su disponible y detalle de pago.',
        'Consultar sus movimientos.',
      ],
    },
  ];

  protected readonly cardItems = [
    {
      name: 'Credix Clasica',
      fileName: 'CredixRoja.jpeg',
      color: '#FFFFFF',
    },
    {
      name: 'Credix Gold',
      fileName: 'CredixGold.jpeg',
      color: '#FFFFFF',
    },
    {
      name: 'Credix Platinum',
      fileName: 'CredixGold.jpeg',
      color: '#FFFFFF',
    },
    {
      name: 'Credix Infinite',
      fileName: 'CredixGold.jpeg',
      color: '#FFFFFF',
    },
  ];

  protected readonly hyperlinkItems = [
    {
      label: 'Costa Rica',
      url: '',
    },
    {
      label: 'Terminos y condiciones',
      url: 'www.terminosycondiciones.credix.con',
    },
    {
      label: 'Consentimiento informado',
      url: 'www.consentimientoinformado.credix.con',
    },
    {
      label: 'CIC',
      url: 'www.cic.credix.con',
    },
    {
      label: 'Reglamento',
      url: 'www.reglamento.credix.con',
    },
  ];

  navigateTo(url: string): void {
    this.router.navigate([url]);
  }

  openEditMassive(): void {
    this.sideModalStore.openSideModal(EditMassiveModal, 'Edicion masiva', '25rem', FooterComponent);
  }

  onExtraProductToggleChange(selected: boolean): void {
    if (selected) {
      this.extraProduct.selected = true;
      return;
    }

    const dialogRef = this.confirmModalStore.open(
      '¿Desactivar la venta de seguro PRF?',
      'Desactivar',
      '',
      '',
      '312px',
      'Cancelar'
    );

    dialogRef.closed.subscribe((result: unknown) => {
      this.extraProduct.selected = result === true ? false : true;
    });
  }

  openEditBenefits(): void {
    this.openEditMassive();
  }
}
