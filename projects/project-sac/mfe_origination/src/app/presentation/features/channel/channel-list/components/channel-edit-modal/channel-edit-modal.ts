import { Component, ElementRef, computed, inject, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConfirmModalStore, LibButtonComponent } from 'crdx-components';
import { Dialog } from '@angular/cdk/dialog';
import { ImportMassiveModal } from '../import-massive-modal/import-massive-modal';
import { TranslateModule } from '@ngx-translate/core';
import { ChannelEditListItemVariantComponent } from './channel-edit-list-item-variant';

type ChannelItem = { name: string; selected: boolean };
type OptionType = 'channels' | 'origin' | 'pdv' | 'medium' | 'commission';
type OptionItem = { type: OptionType; label: string; items: ChannelItem[] };

const DEFAULT_IMPORT_DUPLICATE_ITEMS = ['Canal 01', 'Canal 02', 'Canal 03', 'Canal 04', 'Canal 05'];

@Component({
  selector: 'app-channel-edit-modal',
  standalone: true,
  imports: [
    CommonModule,
    LibButtonComponent,
    TranslateModule,
    ChannelEditListItemVariantComponent,
  ],
  templateUrl: './channel-edit-modal.html',
  styleUrl: './channel-edit-modal.scss',
})

export class ChannelEditModalComponent {
  @ViewChild('fileInput') fileInput: ElementRef | undefined;
  @ViewChild('footerActions') footerActions: ElementRef | undefined;
  readonly confirmModalStore = inject(ConfirmModalStore);
  readonly dialog = inject(Dialog);

  importDuplicateItems = signal<string[]>([...DEFAULT_IMPORT_DUPLICATE_ITEMS]);
  importDuplicateItemIcon = signal('error_outline');
  selectedOptionIndex = signal(0);
  editRequest = signal<string | null>(null);
  options = signal<OptionItem[]>([
    {
      type: 'channels',
      label: 'Canal',
      items: [
        { name: 'Canal 01', selected: false },
        { name: 'Canal 02', selected: true },
        { name: 'Canal 03', selected: true },
        { name: 'Canal 04', selected: false },
        { name: 'Canal 05', selected: true },
        { name: 'Canal 06', selected: false },
      ],
    },
    { type: 'origin', label: 'Origen', items: [] },
    { type: 'pdv', label: 'PDV', items: [] },
    { type: 'medium', label: 'Medio', items: [] },
    { type: 'commission', label: 'Comisión', items: [] },
  ]);
  selectedOption = computed(() => this.options()[this.selectedOptionIndex()]);

  selectOption(idx: number) {
    this.selectedOptionIndex.set(idx);
  }

  onItemNameChange(optionIdx: number, itemIdx: number, value: string) {
    const current = this.options();
    const updated = current.map((opt, i) => {
      if (i === optionIdx) {
        const items = opt.items ?? [];
        return {
          ...opt,
          items: items.map((item, j) => (j === itemIdx ? { ...item, name: value } : item)),
        };
      }
      return opt;
    });
    this.options.set(updated);
  }

  onItemSelectionChange(optionIdx: number, selectedIds: string[]) {
    const selectedSet = new Set(selectedIds);
    const current = this.options();
    const updated = current.map((opt, i) => {
      if (i === optionIdx) {
        const items = opt.items ?? [];
        return {
          ...opt,
          items: items.map((item, j) => ({ ...item, selected: selectedSet.has(String(j)) })),
        };
      }
      return opt;
    });
    this.options.set(updated);
  }

  addChannel() {
    const selectedOptionIdx = this.selectedOptionIndex();
    const current = this.options();
    const updated = current.map((opt, i) =>
      i === selectedOptionIdx ? { ...opt, items: [{ name: '', selected: true }, ...opt.items] } : opt
    );
    this.options.set(updated);
    this.editRequest.set(`0:${Date.now()}`);
  }

  saveUpdateChannels() {
    const dialogRef = this.confirmModalStore.open(
      '¿Guardar cambios?',
      'Guardar',
      '',
      '',
      'max-content',
      'Cancelar'
    );
    dialogRef.closed.subscribe((result: unknown) => {
      if (result === true) {
        this.dialog.closeAll();
      } else {
        console.log('Acción cancelada');
      }
    });

  }

  openFileExplorer(): void {
    this.fileInput?.nativeElement.click();
  }

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement | null;
    const files = input?.files ?? null;
    if (files && files.length > 0) {
      const file = files[0];
      const fileName = file.name.toLowerCase();
      const isTextOrCsv = file.type.startsWith('text/') || /\.(txt|csv)$/.test(fileName);

      if (!isTextOrCsv) {
        this.importDuplicateItems.set([...DEFAULT_IMPORT_DUPLICATE_ITEMS]);
        this.openImportMassiveModal();
        if (input) {
          input.value = '';
        }
        return;
      }

      const fileContent = await file.text();
      const values = fileContent
        .split(/\r?\n|,|;|\t/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0)
        .filter((line) => !line.startsWith('/'));

      const counts = new Map<string, number>();
      for (const value of values) {
        counts.set(value, (counts.get(value) ?? 0) + 1);
      }

      const duplicates = [...counts.entries()]
        .filter(([, count]) => count > 1)
        .map(([value]) => value);

      this.importDuplicateItems.set(duplicates.length > 0 ? duplicates : DEFAULT_IMPORT_DUPLICATE_ITEMS);

      this.openImportMassiveModal();
      if (input) {
        input.value = '';
      }
    }
  }

  openImportMassiveModal(): void {
    this.dialog.open(ImportMassiveModal, {
      width: '19.5rem',
      maxWidth: 'calc(100vw - 3rem)',
      disableClose: true,
      autoFocus: false,
      backdropClass: 'import-massive-modal-backdrop',
      panelClass: 'import-massive-modal-panel',
      data: {
        duplicates: this.importDuplicateItems(),
        itemIcon: this.importDuplicateItemIcon(),
      },
    });
  }

  closeModal() {
    this.dialog.closeAll();
  }

  onCancel() {
    this.closeModal();
  }

  primaryLabel() {
    return this.selectedOption().type === 'channels' ? 'Guardar' : 'Guardar';
  }

  onContinue() {
    this.saveUpdateChannels();
  }

}
