import { Component, DestroyRef, inject, signal, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { FooterComponent, FooterFlowStore, LibButtonComponent, LibIconButtonComponent, SharedBreadcrumbComponent, SharedTableCellTemplateDirective, SharedTableComponent, SharedTableColumn, SlideToggle, registerUiIcons, SideModalStore } from 'crdx-components';
import { DomSanitizer } from '@angular/platform-browser';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { finalize } from 'rxjs';
import { UserCreateComponent } from '../user-create/user-create';
import { UserEditComponent } from '../user-edit/user-edit';
import { GetUsersUseCase } from '../../../../application/user/get-users.use-case';
import { UsersQueryItem } from '../../../../domain/user/users-query.models';
@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [SharedBreadcrumbComponent, TranslateModule, SharedTableComponent, SharedTableCellTemplateDirective, MatIconModule, FormsModule, MatFormFieldModule, MatInputModule, SlideToggle, LibButtonComponent, LibIconButtonComponent],
  templateUrl: './user-list.html',
  styleUrl: './user-list.scss',
})
export class UserListComponent implements OnInit {
  readonly caption = 'Listado de usuarios';
  readonly emptyState = 'No hay usuarios registrados';
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly matIconRegistry = inject(MatIconRegistry);
  private readonly domSanitizer = inject(DomSanitizer);
  private readonly sideModalStore = inject(SideModalStore);
  private readonly footerFlowStore = inject(FooterFlowStore);
  private readonly getUsersUseCase = inject(GetUsersUseCase);
  readonly columns: SharedTableColumn<UserListRow>[] = [
    { key: 'status', header: 'Estado', align: 'start', width: '8%' },
    { key: 'firstName', header: 'Nombre', align: 'start', width: '16%' },
    { key: 'lastName', header: 'Apellido', align: 'start', width: '18%' },
    { key: 'email', header: 'Correo', align: 'start', width: '22%' },
    { key: 'startDate', header: 'Fecha inicio', align: 'start', width: '14%' },
    { key: 'endDate', header: 'Fecha fin', align: 'start', width: '14%' },

    { key: 'actions', header: 'Más', align: 'center', width: '8%' },
  ];

  readonly data = signal<UserListRow[]>([]);
  readonly loading = signal(false);

  ngOnInit(): void {
    registerUiIcons(this.matIconRegistry, this.domSanitizer, ['edit-table', 'visibility']);
    this.loading.set(true);
    this.getUsersUseCase.execute().pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.loading.set(false)),
    ).subscribe({
      next: (users) => {
        this.data.set((users ?? []).map((item) => this.toUserRow(item)));
      },
      error: () => {
        this.data.set(MOCK_USERS);
      },
    });
  }

  navigateTo(url: string): void {
    this.router.navigate([url]);
  }

  goToCreate(): void {
    this.footerFlowStore.setTotalSteps(6);
    this.footerFlowStore.reset();
    this.sideModalStore.openSideModal(
      UserCreateComponent,
      'Crear usuario',
      '19.5rem',
      FooterComponent,
      {
        showBackButton: () => this.footerFlowStore.currentStep() > 1,
        onBack: () => this.footerFlowStore.retreat(),
      }
    );
  }

  goToEdit(_row: any): void {
    this.router.navigate(['../edit'], { relativeTo: this.route });
  }

  openRowSideModal(row: any): void {
     this.footerFlowStore.setTotalSteps(6);
     this.footerFlowStore.reset();
     this.sideModalStore.openSideModal(
      UserEditComponent,
      'Editar usuario',
      '30.875rem',
      FooterComponent,
      {
        showBackButton: () => this.footerFlowStore.currentStep() > 1,
        onBack: () => this.footerFlowStore.retreat(),
      }
    );
  }

  private toUserRow(item: UsersQueryItem): UserListRow {
    const source = item as Record<string, unknown>;
    return {
      status: coerceStatus(item.active ?? item.status ?? item.enabled),
      firstName: coerceText(source['firstName']) || '-',
      lastName: coerceText(source['lastName']) || '-',
      email: coerceText(source['email']) || '-',
      startDate: formatDate(source['start_date'] ?? source['startDate']),
      endDate: formatDate(source['end_date'] ?? source['endDate']),
    };
  }
}


type UserListRow = {
  [key: string]: unknown;
  status: boolean;
  firstName: string;
  lastName: string;
  email: string;
  startDate: string;
  endDate: string;
};

function coerceStatus(value: unknown): boolean {
  if (typeof value === 'boolean') {
    return value;
  }
  if (typeof value === 'number') {
    return value === 1;
  }
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    return ['true', '1', 'active', 'activo', 'enabled', 'habilitado'].includes(normalized);
  }
  return false;
}

function coerceText(value: unknown): string {
  if (value == null) {
    return '';
  }
  return String(value).trim();
}

function formatDate(value: unknown): string {
  const raw = coerceText(value);
  if (!raw) {
    return '-';
  }

  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) {
    return raw;
  }

  return date.toLocaleDateString('es-CR');
}




const MOCK_USERS: UserListRow[] = [
  { status: true, firstName: 'Carlos', lastName: 'Ramírez', email: 'carlos.ramirez@credix.cr', startDate: '01/01/2025', endDate: '31/12/2025' },
  { status: true, firstName: 'María', lastName: 'González', email: 'maria.gonzalez@credix.cr', startDate: '15/03/2025', endDate: '15/03/2026' },
  { status: false, firstName: 'José', lastName: 'Fernández', email: 'jose.fernandez@credix.cr', startDate: '01/06/2024', endDate: '01/06/2025' },
  { status: true, firstName: 'Ana', lastName: 'López', email: 'ana.lopez@credix.cr', startDate: '10/02/2025', endDate: '10/02/2026' },
  { status: true, firstName: 'Luis', lastName: 'Mora', email: 'luis.mora@credix.cr', startDate: '01/04/2025', endDate: '01/04/2026' },
  { status: false, firstName: 'Sofía', lastName: 'Vargas', email: 'sofia.vargas@credix.cr', startDate: '20/07/2024', endDate: '20/07/2025' },
  { status: true, firstName: 'Diego', lastName: 'Castillo', email: 'diego.castillo@credix.cr', startDate: '05/05/2025', endDate: '05/05/2026' },
  { status: true, firstName: 'Laura', lastName: 'Jiménez', email: 'laura.jimenez@credix.cr', startDate: '12/01/2025', endDate: '12/01/2026' },
  { status: false, firstName: 'Andrés', lastName: 'Solano', email: 'andres.solano@credix.cr', startDate: '01/09/2024', endDate: '01/09/2025' },
  { status: true, firstName: 'Valeria', lastName: 'Rojas', email: 'valeria.rojas@credix.cr', startDate: '18/11/2025', endDate: '18/11/2026' },
  { status: true, firstName: 'Ricardo', lastName: 'Calderón', email: 'ricardo.calderon@credix.cr', startDate: '01/01/2025', endDate: '31/12/2025' },
  { status: true, firstName: 'Gabriela', lastName: 'Arias', email: 'gabriela.arias@credix.cr', startDate: '08/03/2025', endDate: '08/03/2026' },
];
