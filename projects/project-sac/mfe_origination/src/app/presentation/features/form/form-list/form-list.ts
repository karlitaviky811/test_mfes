import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';
import {
  ConfirmModalStore,
  FooterComponent,
  FooterFlowStore,
  LibButtonComponent,
  SharedTableCellTemplateDirective,
  SharedBreadcrumbComponent,
  SharedTableColumn,
  SharedTableComponent,
  SideModalStore,
  SlideToggle,
  LibIconButtonComponent,
} from 'crdx-components';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { TranslateModule } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import { FormEditModal } from './components/fom-edit-modal/fom-edit-modal';
import { FormCreateModal } from './components/form-create-modal/form-create-modal';
import { FormMassiveCreateFooterComponent } from './components/form-massive-create-modal/form-massive-create-footer';
import { FormMassiveCreateModal } from './components/form-massive-create-modal/form-massive-create-modal';
import { FormMassiveEditFooterComponent } from './components/form-massive-edit-modal/form-massive-edit-footer';
import { FormMassiveEditModal } from './components/form-massive-edit-modal/form-massive-edit-modal';
import { FormListFilters } from './components/form-list-filters/form-list-filters';
interface FormRow {
  [key: string]: unknown;
  status: boolean;
  channel: string;
  origin: string;
  pdv: string;
  medium: string;
  url: string;
  editBy: string;
  actions: string;
}

@Component({
  selector: 'app-form-list',
  imports: [
    SharedBreadcrumbComponent,
    MatTabsModule,
        MatFormFieldModule,
    MatSelectModule,
    FormsModule,
    ReactiveFormsModule,
    TranslateModule,
    SharedTableComponent,
    SharedTableCellTemplateDirective,
    MatIconModule,
    MatInputModule,
    MatButtonModule,
    MatMenuModule,
    SlideToggle,
    LibButtonComponent,
    FormListFilters,
    LibIconButtonComponent,
  ],
  templateUrl: './form-list.html',
  styleUrl: './form-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormList implements AfterViewInit {
  readonly caption = 'Listado de formularios';
  readonly emptyState = 'No hay formularios registrados';
  private readonly router = inject(Router);
  private readonly matIconRegistry = inject(MatIconRegistry);
  private readonly domSanitizer = inject(DomSanitizer);
  private readonly sideModalStore = inject(SideModalStore);
  private readonly confirmModalStore = inject(ConfirmModalStore);
  private readonly footerFlowStore = inject(FooterFlowStore);
  private readonly cdr = inject(ChangeDetectorRef);

  filterColumns: SharedTableColumn<FormRow>[] = [
    { key: 'status', header: 'Estado', align: 'start', width: '112px' },
    { key: 'channel', header: 'Canal', align: 'start', width: '144px' },
    { key: 'origin', header: 'Origen', align: 'start', width: '144px' },
    { key: 'pdv', header: 'PDV', align: 'start', width: '136px' },
    { key: 'medium', header: 'Medio', align: 'start', width: '144px' },
    { key: 'url', header: 'URL', align: 'start', width: '320px' },
    { key: 'editBy', header: 'Editor', align: 'start', width: '160px' },
    { key: 'actions', header: 'Más', align: 'center', width: '120px' },
  ];


  filterDisabledColumns: SharedTableColumn<FormRow>[] = [
    { key: 'channel', header: 'Canal', align: 'start', width: '144px' },
    { key: 'origin', header: 'Origen', align: 'start', width: '144px' },
    { key: 'pdv', header: 'PDV', align: 'start', width: '136px' },
    { key: 'medium', header: 'Medio', align: 'start', width: '144px' },
    { key: 'url', header: 'URL', align: 'start', width: '320px' },
    { key: 'editBy', header: 'Editor', align: 'start', width: '160px' },
  ];
  data = USER_DATA;

  constructor() {
    this.matIconRegistry.addSvgIcon(
      'archive',
      this.domSanitizer.bypassSecurityTrustResourceUrl('assets/icons/archive.svg')
    );
  }

  ngAfterViewInit(): void {
    // Forzar detección de cambios después de que la vista esté completamente inicializada
    // Esto es necesario para que mat-select se detecte correctamente dentro de mat-tab con OnPush
    setTimeout(() => {
      this.cdr.markForCheck();
      this.cdr.detectChanges();
    }, 0);
  }
  navigateTo(url: string): void {
    this.router.navigate([url]);
  }

  goToCreate(): void {
    this.footerFlowStore.setTotalSteps(2);
    this.footerFlowStore.reset();
    this.sideModalStore.openSideModal(FormCreateModal, 'Crear formulario', '37.5rem', FooterComponent, {
      showBackButton: () => this.footerFlowStore.currentStep() > 1,
      onBack: () => this.footerFlowStore.retreat(),
    });
  }

  goToMassiveCreate(): void {
    this.footerFlowStore.setTotalSteps(2);
    this.footerFlowStore.reset();
    this.sideModalStore.openSideModal(
      FormMassiveCreateModal,
      'Creacion masiva',
      '600px',
      FormMassiveCreateFooterComponent,
      {
        showBackButton: () => this.footerFlowStore.currentStep() > 1,
        onBack: () => this.footerFlowStore.retreat(),
      }
    );
  }

  goToMassiveEdit(): void {
    this.footerFlowStore.setTotalSteps(2);
    this.footerFlowStore.reset();
    this.sideModalStore.openSideModal(
      FormMassiveEditModal,
      'Edición masiva',
      '600px',
      FormMassiveEditFooterComponent,
      {
        showBackButton: () => this.footerFlowStore.currentStep() > 1,
        onBack: () => this.footerFlowStore.retreat(),
      }
    );
  }

  noop(): void {
    // TODO: conectar acciones del menú a sus rutas/handlers reales.
  }

  copyUrl(row: FormRow): void {
    const rawUrl = row.url;
    const url = typeof rawUrl === 'string' ? rawUrl : '';
    if (!url) {
      return;
    }
    void navigator.clipboard?.writeText(url);
  }

  onStatusToggleRequest(row: FormRow, checked: boolean): void {
    if (row.status === checked) {
      return;
    }

    const deactivating = !checked;
    const title = deactivating ? '¿Dar de baja el formulario?' : '¿Activar el formulario?';
    const confirmLabel = deactivating ? 'Dar de baja' : 'Activar';
    const description = deactivating ? 'Esta acción es irreversible.' : '';

    const dialogRef = this.confirmModalStore.open(
      title,
      confirmLabel,
      '',
      '',
      '19.5rem',
      'Cancelar',
      { description }
    );

    dialogRef.closed.subscribe((result: unknown) => {
      if (result === true) {
        row.status = checked;
        this.data = [...this.data];
        this.cdr.markForCheck();
      }
    });
  }


  openRowSideModal(row: any): void {
    this.footerFlowStore.setTotalSteps(1);
    this.footerFlowStore.reset();
    this.sideModalStore.openSideModal(FormEditModal, 'Editar formulario', '37.5rem', FooterComponent, {
      showBackButton: () => this.footerFlowStore.currentStep() > 1,
      onBack: () => this.footerFlowStore.retreat(),
    });
  }

}



const USER_DATA: FormRow[] = [
  {
    status: true,
    channel: 'Web',
    origin: 'Landing',
    pdv: 'PDV-001',
    medium: 'Orgánico',
    url: 'https://example.com',
    editBy: 'mtgonzalez',
    actions: 'ver',
  },
  {
    status: false,
    channel: 'App',
    origin: 'Campaña',
    pdv: 'PDV-014',
    medium: 'Paid',
    url: 'https://example.com',
    editBy: 'cramirez',
    actions: 'ver',
  },
  {
    status: true,
    channel: 'WhatsApp',
    origin: 'Referido',
    pdv: 'PDV-023',
    medium: 'Directo',
    url: 'https://example.com',
    editBy: 'itorres',
    actions: 'ver',
  },
  {
    status: false,
    channel: 'Call Center',
    origin: 'Inbound',
    pdv: 'PDV-032',
    medium: 'Telefónico',
    url: 'https://example.com',
    editBy: 'rjimenez',
    actions: 'ver',
  },
  {
    status: true,
    channel: 'Sucursal',
    origin: 'Físico',
    pdv: 'PDV-041',
    medium: 'Presencial',
    url: 'https://example.com',
    editBy: 'fcastro',
    actions: 'ver',
  },
];
