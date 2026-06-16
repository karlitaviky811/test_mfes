import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { SharedTableColumn, registerUiIcons } from 'crdx-components';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { DomSanitizer } from '@angular/platform-browser';
import { TranslateModule } from '@ngx-translate/core';
import { USER_ADMINISTRATION_DATA, type UserAdministrationRow } from '@mfe-workspace/lib-state';

@Component({
  selector: 'app-user-administration',
  standalone: true,
  imports: [
    RouterOutlet,
    TranslateModule,
    MatIconModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSlideToggleModule],
  templateUrl: './user-administration.html',
  styleUrl: './user-administration.scss',
})
export class UserAdministrationComponent implements OnInit {
  readonly caption = 'Listado de usuarios';
  readonly router = inject(Router);
  readonly matIconRegistry = inject(MatIconRegistry);
  readonly domSanitizer = inject(DomSanitizer);
  readonly emptyState = 'No hay usuarios registrados';

  readonly columns: SharedTableColumn<UserAdministrationRow>[] = [
    { key: 'status', header: 'Estado', align: 'start', width: '20%' },
    { key: 'identity', header: 'Identificación', width: '20%' },
    { key: 'fullName', header: 'Nombre Completo', align: 'start', width: '30%' },
    { key: 'user', header: 'Usuario', align: 'start', width: '20%' },
    { key: 'actions', header: 'Más', align: 'center', width: '20%' },
  ];

  readonly data = USER_ADMINISTRATION_DATA;

  ngOnInit(): void {
    registerUiIcons(this.matIconRegistry, this.domSanitizer, ['edit-table', 'visibility']);
  }

  navigateTo(url: string): void {
    this.router.navigate([url]);
  }

  goToCreate(): void {
    this.router.navigate(['/create']);
  }
}

