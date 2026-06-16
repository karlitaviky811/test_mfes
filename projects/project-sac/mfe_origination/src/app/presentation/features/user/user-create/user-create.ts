import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LibListItemData, LibSelectOption, LibTextFieldComponent, SlideToggle } from 'crdx-components';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FooterFlowStore } from 'crdx-components';
import { SelectAndListOptionsComponent } from '../components/select-and-list-options/select-and-list-options';

interface ToggleItem {
  name: string;
  selected: boolean;
}

@Component({
  selector: 'app-user-create',
  standalone: true,
  imports: [
    SelectAndListOptionsComponent,
    SlideToggle,
    LibTextFieldComponent,
    ReactiveFormsModule,
  ],
  templateUrl: './user-create.html',
  styleUrl: './user-create.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserCreateComponent {
  private readonly fb = inject(FormBuilder);
  private readonly flowStore = inject(FooterFlowStore);

  readonly form = this.fb.nonNullable.group({
    user: this.fb.control(''),
  });
  readonly ownerForm = this.fb.nonNullable.group({
    ownerType: this.fb.control<string[]>([
      'Comercio 1',
      'Comercio 4',
      'Comercio 6',
      'Comercio 7',
    ]),
    ownerPDV: this.fb.control<string[]>([]),
  });
  readonly currentStep = this.flowStore.currentStep;
  readonly channels: ToggleItem[] = [
    { name: 'List item', selected: true },
    { name: 'List item', selected: true },
    { name: 'List item', selected: true },
    { name: 'List item', selected: true },
    { name: 'List item', selected: true },
    { name: 'List item', selected: true },
    { name: 'List item', selected: true },
    { name: 'List item', selected: true },
  ];
  readonly ownerTypes = [
    { value: 'Comercio 1', description: 'Menu item 1' },
    { value: 'Comercio 2', description: 'Menu item 2' },
    { value: 'Comercio 3', description: 'Menu item 3' },
    { value: 'Comercio 4', description: 'Menu item 4' },
    { value: 'Comercio 5', description: 'Menu item 5' },
    { value: 'Comercio 6', description: 'Menu item 6' },
    { value: 'Comercio 7', description: 'Menu item 7' },
    { value: 'Comercio 8', description: 'Menu item 8' },
    { value: 'Comercio 9', description: 'Menu item 9' },
  ];
  readonly ownerPDV = [
    { value: 'PDV 1', description: 'PDV 1' },
    { value: 'PDV 2', description: 'PDV 2' },
    { value: 'PDV 3', description: 'PDV 3' },
  ];
  readonly mediumItems: ToggleItem[] = [
    { name: 'Medio 01', selected: true },
    { name: 'Medio 02', selected: false },
    { name: 'Medio 03', selected: true },
    { name: 'Medio 04', selected: false },
    { name: 'Medio 05', selected: true },
    { name: 'Medio 06', selected: false },
  ];

  constructor() {
    this.flowStore.reset();
  }

  private listItemsFrom(items: ToggleItem[], prefix: string): LibListItemData[] {
    return items.map((item, index) => ({
      id: `${prefix}-${index}`,
      label: item.name,
    }));
  }

  private selectedIdsFrom(items: ToggleItem[], prefix: string): string[] {
    return items
      .map((item, index) => ({ item, id: `${prefix}-${index}` }))
      .filter(({ item }) => item.selected)
      .map(({ id }) => id);
  }

  private updateSelection(items: ToggleItem[], prefix: string, selectedIds: string[]): ToggleItem[] {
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
    this.channels.splice(0, this.channels.length, ...this.updateSelection(this.channels, 'channel', selectedIds));
  }

  mediumListItems(): LibListItemData[] {
    return this.listItemsFrom(this.mediumItems, 'medium');
  }

  selectedMediumIds(): string[] {
    return this.selectedIdsFrom(this.mediumItems, 'medium');
  }

  onMediumSelectionChange(selectedIds: string[]): void {
    this.mediumItems.splice(0, this.mediumItems.length, ...this.updateSelection(this.mediumItems, 'medium', selectedIds));
  }

  ownerPdvOptions(): LibSelectOption<string>[] {
    return this.ownerPDV.map((pdv) => ({
      value: pdv.value,
      label: pdv.description,
    }));
  }

  ownerTypeOptions(): LibSelectOption<string>[] {
    return this.ownerTypes.map((ownerType) => ({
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
      const match = this.ownerTypes.find((ownerType) => ownerType.value === selectedId);
      return {
        id: selectedId,
        label: match?.description ?? selectedId,
      };
    });
  }

  pdvListItems(): LibListItemData[] {
    return this.ownerPDV.map((pdv) => ({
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
    const orderedIds = this.ownerPDV
      .map((pdv) => pdv.value)
      .filter((id) => selectedSet.has(id));

    this.ownerForm.get('ownerPDV')?.setValue(orderedIds);
  }

  onOwnerTypeSelectionChange(selectedIds: string[]): void {
    const selectedSet = new Set(selectedIds);
    const orderedIds = this.ownerTypes
      .map((ownerType) => ownerType.value)
      .filter((id) => selectedSet.has(id));

    this.ownerForm.get('ownerType')?.setValue(orderedIds);
  }
}
