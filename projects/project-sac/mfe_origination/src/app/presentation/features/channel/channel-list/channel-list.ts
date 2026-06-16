import { Component, computed, inject, signal } from '@angular/core';
import { SharedBreadcrumbComponent, LibListItemComponent, LibListItemData, LibButtonComponent, SideModalStore, LibDividerComponent, FooterComponent, FooterFlowStore } from 'crdx-components';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { TranslateModule } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ChannelEditModalComponent } from './components/channel-edit-modal/channel-edit-modal';
import { ConfirmModalStore } from 'crdx-components';

interface ChannelListOption {
  id: string;
  label: string;
}

interface ChannelListPdv {
  id: string;
  name: string;
  selected: boolean;
}

interface ChannelListItemsByOption {
  [optionId: string]: ChannelListPdv[];
}

@Component({
  selector: 'app-channel-list',
  standalone: true,
  imports: [SharedBreadcrumbComponent, LibDividerComponent, FormsModule, CommonModule, TranslateModule, LibListItemComponent, LibButtonComponent, MatFormFieldModule, MatSelectModule, MatIconModule, MatListModule],
  templateUrl: './channel-list.html',
  styleUrl: './channel-list.scss',
})
export class ChannelListComponent {
  private readonly router = inject(Router);
  private readonly sideModalStore = inject(SideModalStore);
  private readonly footerFlowStore = inject(FooterFlowStore);

  readonly confirmModalStore = inject(ConfirmModalStore);
  isPDVOpen = false;
  canales = [
    { name: 'Canal 01', selected: false },
    { name: 'Canal 02', selected: true },
    { name: 'Canal 03', selected: true },
    { name: 'Canal 04', selected: false },
    { name: 'Canal 05', selected: true },
    { name: 'Canal 06', selected: false },
  ];
  selectedCanales: string[] = [];
  readonly listItems: ChannelListOption[] = [
    { id: 'canal', label: 'Canal' },
    { id: 'origen', label: 'Origen' },
    { id: 'comercio', label: 'Comercio' },
    { id: 'pdv', label: 'PDV' },
    { id: 'comision', label: 'Comisión' },
    { id: 'area', label: 'Área' },
    { id: 'departamento', label: 'Departamento' },
  ];
  readonly itemsByOption = signal<ChannelListItemsByOption>({
    canal: [
      { id: 'canal-01', name: 'Canal 01', selected: true },
      { id: 'canal-02', name: 'Canal 02', selected: false },
      { id: 'canal-03', name: 'Canal 03', selected: true },
      { id: 'canal-04', name: 'Canal 04', selected: false },
    ],
    origen: [
      { id: 'origen-01', name: 'Origen 01', selected: true },
      { id: 'origen-02', name: 'Origen 02', selected: false },
      { id: 'origen-03', name: 'Origen 03', selected: true },
    ],
    comercio: [
      { id: 'comercio-01', name: 'Comercio 01', selected: false },
      { id: 'comercio-02', name: 'Comercio 02', selected: true },
      { id: 'comercio-03', name: 'Comercio 03', selected: true },
      { id: 'comercio-04', name: 'Comercio 04', selected: false },
    ],
    pdv: [
      { id: 'pdv-01', name: 'PDV 01', selected: false },
      { id: 'pdv-02', name: 'PDV 02', selected: true },
      { id: 'pdv-03', name: 'PDV 03', selected: true },
      { id: 'pdv-04', name: 'PDV 04', selected: false },
      { id: 'pdv-05', name: 'PDV 05', selected: true },
      { id: 'pdv-06', name: 'PDV 06', selected: false },
      { id: 'pdv-07', name: 'PDV 07', selected: false },
      { id: 'pdv-08', name: 'PDV 08', selected: true },
      { id: 'pdv-09', name: 'PDV 09', selected: true },
      { id: 'pdv-10', name: 'PDV 10', selected: false },
      { id: 'pdv-11', name: 'PDV 11', selected: true },
      { id: 'pdv-12', name: 'PDV 12', selected: false },
    ],
    comision: [
      { id: 'comision-01', name: 'Comisión 01', selected: true },
      { id: 'comision-02', name: 'Comisión 02', selected: false },
      { id: 'comision-03', name: 'Comisión 03', selected: true },
    ],
    area: [
      { id: 'area-01', name: 'Área 01', selected: true },
      { id: 'area-02', name: 'Área 02', selected: false },
      { id: 'area-03', name: 'Área 03', selected: false },
    ],
    departamento: [
      { id: 'departamento-01', name: 'Departamento 01', selected: false },
      { id: 'departamento-02', name: 'Departamento 02', selected: true },
      { id: 'departamento-03', name: 'Departamento 03', selected: true },
      { id: 'departamento-04', name: 'Departamento 04', selected: false },
    ],
  });
  selectedPDV: string[] = [];
  readonly activeOptionId = signal<string | null>('pdv');
  readonly activeOption = computed(() => this.listItems.find(item => item.id === this.activeOptionId()) ?? null);
  readonly activeListItems = computed<LibListItemData[]>(() => {
    const optionId = this.activeOptionId();
    if (!optionId) return [];
    return (this.itemsByOption()[optionId] ?? []).map(item => ({
      id: item.id,
      label: item.name,
    }))
  });
  readonly selectedActiveIds = computed<string[]>(() => {
    const optionId = this.activeOptionId();
    if (!optionId) return [];
    return (this.itemsByOption()[optionId] ?? [])
      .filter(item => item.selected)
      .map(item => item.id);
  });

  constructor() {
    this.selectedPDV = (this.itemsByOption()['pdv'] ?? []).filter(p => p.selected).map(p => p.name);
  }
  navigateTo(url: string): void {
    this.router.navigate([url]);
  }

  onPDVToggleChange() {
    const dialogRef = this.confirmModalStore.open(
      '¿Confirmar cambios?',
      'Confirmar',
      '',
      '',
      'max-content',
      'Cancelar'
    );
    dialogRef.closed.subscribe((result: unknown) => {
      if (result === true) {
        this.selectedPDV = (this.itemsByOption()['pdv'] ?? []).filter(p => p.selected).map(p => p.name);
      } else {
        const previousSelection = new Set(this.selectedPDV);
        this.itemsByOption.update(items => ({
          ...items,
          pdv: (items['pdv'] ?? []).map(pdv => ({
            ...pdv,
            selected: previousSelection.has(pdv.name),
          })),
        }));
      }
    });


  }


  onCanalToggleChange(event: any, canal: any) {
    canal.selected = typeof event === 'boolean' ? event : !!event?.checked;
    this.selectedCanales = this.canales.filter(c => c.selected).map(c => c.name);
  }


  toggleItem(item: ChannelListOption, event?: MouseEvent): void {
    this.activeOptionId.update(current => (current === item.id ? null : item.id));

    const eventTarget = event?.target;
    const fromTarget = eventTarget instanceof HTMLElement
      ? eventTarget.closest<HTMLButtonElement>('button.lib-mat-btn')
      : null;
    const currentTarget = event?.currentTarget;
    const fromHost = currentTarget instanceof HTMLElement
      ? currentTarget.querySelector<HTMLButtonElement>('button.lib-mat-btn')
      : null;

    (fromTarget ?? fromHost)?.blur();
  }

  trackOption(_: number, item: ChannelListOption): string {
    return item.id;
  }

  openEditChannels(): void {
    this.footerFlowStore.setTotalSteps(1);
    this.footerFlowStore.reset();
    this.sideModalStore.openSideModal(ChannelEditModalComponent, 'Editar canales', '25rem', FooterComponent);
  }

  onActiveSelectionChange(selectedIds: string[]): void {
    const optionId = this.activeOptionId();
    if (!optionId) return;
    const selectedSet = new Set(selectedIds);

    this.itemsByOption.update(items => ({
      ...items,
      [optionId]: (items[optionId] ?? []).map(item => ({
        ...item,
        selected: selectedSet.has(item.id),
      })),
    }));

    //this.onPDVToggleChange();
  }

  demoCheckboxChecked = signal(false);
}
