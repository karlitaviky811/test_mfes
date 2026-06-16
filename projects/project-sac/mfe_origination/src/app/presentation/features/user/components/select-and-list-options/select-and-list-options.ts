import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import {
  LibListItemComponent,
  LibListItemData,
  LibSelectFieldComponent,
  LibSelectOption,
} from 'crdx-components';

@Component({
  selector: 'app-select-and-list-options',
  standalone: true,
  imports: [ReactiveFormsModule, LibSelectFieldComponent, LibListItemComponent],
  templateUrl: './select-and-list-options.html',
  styleUrl: './select-and-list-options.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectAndListOptionsComponent {
  readonly showSelect = input(true);
  readonly form = input<FormGroup | null>(null);
  readonly title = input('');
  readonly controlName = input('ownerPDV');
  readonly label = input('PDV');
  readonly mode = input<'single' | 'multiple'>('multiple');
  readonly options = input<LibSelectOption<string>[]>([]);
  readonly filterable = input(true);
  readonly filterPlaceholder = input('Buscar...');
  readonly selectWidth = input(280);

  readonly items = input.required<LibListItemData[]>();
  readonly selectedIds = input.required<string[]>();
  readonly multiple = input(true);
  readonly showCheckbox = input(true);
  readonly showAvatar = input(false);
  readonly showDividers = input(true);
  readonly backgroundColor = input('var(--pallete-scheme-surface-surface-container-lowest, #FFF)');
  readonly listWidth = input('100%');
  readonly checkboxPosition = input<'leading' | 'trailing'>('trailing');
  readonly hideListWhenEmpty = input(false);

  readonly visibleItems = computed(() => {
    if (!this.showSelect()) {
      return this.items();
    }

    const selectedSet = new Set(this.selectedIds());
    return this.items().filter((item) => selectedSet.has(item.id));
  });

  readonly visibleSelectedIds = computed(() => {
    if (!this.showSelect()) {
      return this.selectedIds();
    }

    const visibleSet = new Set(this.visibleItems().map((item) => item.id));
    return this.selectedIds().filter((id) => visibleSet.has(id));
  });

  readonly selectionChange = output<string[]>();

  onSelectionChange(ids: string[]): void {
    this.selectionChange.emit(ids);
  }
}
