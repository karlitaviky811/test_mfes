import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import { SlideToggle, ConfirmModalStore } from 'crdx-components';
import { TranslateModule } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { SelectAndListOptionsComponent } from '../components/select-and-list-options/select-and-list-options';
import { LibListItemData, LibSelectOption } from 'crdx-components';

@Component({
  selector: 'app-user-edit',
  standalone: true,
  imports: [
    TranslateModule,
    CommonModule,
    MatButtonModule,
    MatInputModule,
    MatIconModule,
    MatSelectModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatTabsModule,
    SlideToggle,
    SelectAndListOptionsComponent,
  ],
  templateUrl: './user-edit.html',
  styleUrl: './user-edit.scss',
})
export class UserEditComponent {
  readonly confirmModalStore = inject(ConfirmModalStore);
  readonly router = inject(Router);

  channels = [
    { name: 'Canal 01', selected: true },
    { name: 'Canal 02', selected: false },
    { name: 'Canal 03', selected: false },
    { name: 'Canal 04', selected: true },
    { name: 'Canal 05', selected: false },
    { name: 'Canal 06', selected: true },
    { name: 'Canal 07', selected: false },
    { name: 'Canal 08', selected: false },
    { name: 'Canal 09', selected: true },
    { name: 'Canal 10', selected: false },
    { name: 'Canal 11', selected: true },
    { name: 'Canal 12', selected: false },
    { name: 'Canal 13', selected: false },
    { name: 'Canal 14', selected: true },
    { name: 'Canal 15', selected: false },
  ];

  origins = [
    { name: 'Origen 01', selected: true },
    { name: 'Origen 02', selected: false },
    { name: 'Origen 03', selected: true },
    { name: 'Origen 04', selected: false },
  ];

  mediums = [
    { name: 'Medio 01', selected: true },
    { name: 'Medio 02', selected: false },
    { name: 'Medio 03', selected: true },
    { name: 'Medio 04', selected: false },
  ];

  ownerForm = new FormGroup({
    ownerType: new FormControl<string[]>([]),
    ownerPDV: new FormControl<string[]>([]),
  });

  ownerTypes = signal([
    { value: 'Comercio 01', description: 'Comercio 01' },
    { value: 'Comercio 02', description: 'Comercio 02' },
    { value: 'Comercio 03', description: 'Comercio 03' },
  ]);

  ownerPDV = signal([
    { value: 'PDV 01', description: 'PDV 01' },
    { value: 'PDV 02', description: 'PDV 02' },
    { value: 'PDV 03', description: 'PDV 03' },
  ]);


  ownerPdvOptions(): LibSelectOption<string>[] {
    return this.ownerPDV().map((pdv) => ({
      value: pdv.value,
      label: pdv.description,
    }));
  }

  private listItemsFrom(items: Array<{ name: string }>, prefix: string): LibListItemData[] {
    return items.map((item, index) => ({
      id: `${prefix}-${index}`,
      label: item.name,
    }));
  }

  private selectedIdsFrom(items: Array<{ selected: boolean }>, prefix: string): string[] {
    return items
      .map((item, index) => ({ item, id: `${prefix}-${index}` }))
      .filter(({ item }) => item.selected)
      .map(({ id }) => id);
  }

  private updateSelection<T extends { selected: boolean }>(items: T[], prefix: string, selectedIds: string[]): T[] {
    const selectedSet = new Set(selectedIds);
    return items.map((item, index) => ({
      ...item,
      selected: selectedSet.has(`${prefix}-${index}`),
    }));
  }

  channelListItems(): LibListItemData[] {
    return this.listItemsFrom(this.channels, 'channel');
  }

  selectedChannelIds(): string[] {
    return this.selectedIdsFrom(this.channels, 'channel');
  }

  onChannelSelectionChange(selectedIds: string[]): void {
    this.channels = this.updateSelection(this.channels, 'channel', selectedIds);
  }

  originListItems(): LibListItemData[] {
    return this.listItemsFrom(this.origins, 'origin');
  }

  selectedOriginIds(): string[] {
    return this.selectedIdsFrom(this.origins, 'origin');
  }

  onOriginSelectionChange(selectedIds: string[]): void {
    this.origins = this.updateSelection(this.origins, 'origin', selectedIds);
  }

  mediumListItems(): LibListItemData[] {
    return this.listItemsFrom(this.mediums, 'medium');
  }

  selectedMediumIds(): string[] {
    return this.selectedIdsFrom(this.mediums, 'medium');
  }

  onMediumSelectionChange(selectedIds: string[]): void {
    this.mediums = this.updateSelection(this.mediums, 'medium', selectedIds);
  }

  ownerTypeOptions(): LibSelectOption<string>[] {
    return this.ownerTypes().map((ownerType) => ({
      value: ownerType.value,
      label: ownerType.description,
    }));
  }

  selectedOwnerTypeIds(): string[] {
    const selected = this.ownerForm.get('ownerType')?.value;
    return Array.isArray(selected) ? selected : [];
  }

  selectedOwnerTypeListItems(): LibListItemData[] {
    return this.selectedOwnerTypeIds().map((selectedId) => {
      const match = this.ownerTypes().find((ownerType) => ownerType.value === selectedId);
      return {
        id: selectedId,
        label: match?.description ?? selectedId,
      };
    });
  }

  pdvListItems(): LibListItemData[] {
    return this.ownerPDV().map((pdv) => ({
      id: pdv.value,
      label: pdv.description,
    }));
  }

  selectedPdvIds(): string[] {
    const selected = this.ownerForm.get('ownerPDV')?.value;
    return Array.isArray(selected) ? selected : [];
  }

  onPdvSelectionChange(selectedIds: string[]): void {
    const selectedSet = new Set(selectedIds);
    const orderedIds = this.ownerPDV()
      .map((pdv) => pdv.value)
      .filter((id) => selectedSet.has(id));

    this.ownerForm.get('ownerPDV')?.setValue(orderedIds);
  }

  onOwnerTypeSelectionChange(selectedIds: string[]): void {
    const selectedSet = new Set(selectedIds);
    const orderedIds = this.ownerTypes()
      .map((ownerType) => ownerType.value)
      .filter((id) => selectedSet.has(id));

    this.ownerForm.get('ownerType')?.setValue(orderedIds);
  }

  navigateTo(url: string): void {
    this.router.navigate([url]);
  }

  saveUser() {
    const dialogRef = this.confirmModalStore.open(
      '¿Guardar cambios?',
      'Guardar',
      '',
      '',
      'max-content',
      'Cancelar',
    );

    dialogRef.closed.subscribe((_result: unknown) => {
      // TODO: conectar acción de guardado al use case correspondiente
    });
  }



}
