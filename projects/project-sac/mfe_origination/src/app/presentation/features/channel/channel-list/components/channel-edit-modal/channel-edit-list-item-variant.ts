import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { LibCheckboxComponent, LibListItemComponent, LibListItemData } from 'crdx-components';

export interface ChannelEditVariantItem {
  name: string;
  selected?: boolean;
}

@Component({
  selector: 'app-channel-edit-list-item-variant',
  standalone: true,
  imports: [CommonModule, LibListItemComponent, LibCheckboxComponent],
  templateUrl: './channel-edit-list-item-variant.html',
  styleUrl: './channel-edit-list-item-variant.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChannelEditListItemVariantComponent {
  private readonly editInputRef = viewChild<ElementRef<HTMLInputElement>>('editInput');

  readonly items = input<ChannelEditVariantItem[]>([]);
  readonly editRequest = input<string | null>(null);
  readonly itemNameChange = output<{ index: number; name: string }>();
  readonly itemSelectionChange = output<string[]>();
  readonly editingId = signal<string | null>(null);
  readonly draftName = signal('');

  readonly selectedIds = computed<string[]>(() =>
    this.items()
      .map((item, index) => ({ id: String(index), selected: !!item.selected }))
      .filter((item) => item.selected)
      .map((item) => item.id)
  );

  readonly listItems = computed<LibListItemData[]>(() =>
    this.items().map((item, index) => ({
      id: String(index),
      label: item.name,
    }))
  );

  constructor() {
    effect(() => {
      const request = this.editRequest();
      if (!request) {
        return;
      }

      const [id] = request.split(':');
      if (id !== undefined) {
        this.startEdit(id);
      }
    });
  }

  startEdit(id: string): void {
    this.editingId.set(id);
    const index = Number(id);
    const item = this.items()[index];
    this.draftName.set(item?.name ?? '');
    this.focusEditInput();
  }

  onDraftNameChange(value: string): void {
    this.draftName.set(value);
  }

  onNativeInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.onDraftNameChange(target?.value ?? '');
  }

  cancelEdit(): void {
    this.editingId.set(null);
    this.draftName.set('');
  }

  saveEdit(id: string): void {
    const index = Number(id);
    const original = this.items()[index]?.name ?? '';
    const nextName = this.draftName().trim() || original;
    this.itemNameChange.emit({ index, name: nextName });
    this.editingId.set(null);
    this.draftName.set('');
    this.focusEditInput();
  }

  isSelected(id: string): boolean {
    return this.selectedIds().includes(id);
  }

  onCheckboxChange(id: string, checked: boolean): void {
    const current = new Set(this.selectedIds());
    if (checked) {
      current.add(id);
    } else {
      current.delete(id);
    }
    this.itemSelectionChange.emit([...current]);
  }

  private focusEditInput(): void {
    afterNextRender(() => {
      const input = this.editInputRef()?.nativeElement;
      if (!input) {
        return;
      }

      input.focus();
      const cursorAtEnd = input.value.length;
      input.setSelectionRange(cursorAtEnd, cursorAtEnd);
    });
  }
}
