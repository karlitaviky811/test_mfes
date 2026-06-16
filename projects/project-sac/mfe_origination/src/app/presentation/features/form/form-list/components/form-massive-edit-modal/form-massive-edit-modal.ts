import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {
  FooterFlowStore,
  LibSelectFieldComponent,
  LibTextFieldComponent,
} from 'crdx-components';
import { FormMassiveEditFlowStore } from './form-massive-edit-flow.store';

interface SelectOption {
  value: string;
  label: string;
}

interface MatchingRecord {
  canal: string;
  origen: string;
  comercio: string;
  pdv: string[];
}

@Component({
  selector: 'app-form-massive-edit-modal',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    LibSelectFieldComponent,
    LibTextFieldComponent,
  ],
  templateUrl: './form-massive-edit-modal.html',
  styleUrl: './form-massive-edit-modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormMassiveEditModal {
  private readonly destroyRef = inject(DestroyRef);
  private readonly footerFlowStore = inject(FooterFlowStore);
  private readonly flowState = inject(FormMassiveEditFlowStore);
  readonly previewWideSrc = '/assets/images/preview-form.jpg';
  readonly previewNarrowSrc = '/assets/images/preview-form.jpg';

  readonly currentStep = this.footerFlowStore.currentStep;
  readonly categoryControl = new FormControl<string | null>(null);
  readonly subCategoryControl = new FormControl<string | null>(null);
  readonly gifControl = new FormControl('', { nonNullable: true });
  readonly backgroundControl = new FormControl('#FFFFFF', { nonNullable: true });
  readonly descriptionControl = new FormControl('', { nonNullable: true });
  readonly selectedCategory = signal('');
  readonly selectedSubCategory = signal('');
  readonly selectedGifUrl = signal('');

  readonly categoryOptions: SelectOption[] = [
    { value: 'pdv', label: 'PDV' },
    { value: 'comercio', label: 'Comercio' },
    { value: 'origen', label: 'Origen' },
  ];

  readonly subCategoryOptionsByCategory: Record<string, SelectOption[]> = {
    pdv: this.getCommonOptions('Cartago', 'Curridabat', 'Escazú', 'Tibás'),
    comercio: this.getCommonOptions('EPA', 'Walmart', 'Maxi Pali'),
    origen: this.getCommonOptions('EPA', 'App', 'Web'),
  };

  readonly subCategoryLabelByCategory: Record<string, string> = {
    pdv: 'PDV a editar',
    comercio: 'Comercio a editar',
    origen: 'Origen a editar',
  };

  readonly subCategoryPlaceholderByCategory: Record<string, string> = {
    pdv: 'Seleccionar PDV',
    comercio: 'Seleccionar comercio',
    origen: 'Seleccionar origen',
  };

  readonly subCategoryOptions = computed(() =>
    this.subCategoryOptionsByCategory[this.selectedCategory()] ?? []
  );

  readonly subCategoryLabel = computed(() =>
    this.subCategoryLabelByCategory[this.selectedCategory()] ?? 'Seleccionar'
  );

  readonly subCategoryPlaceholder = computed(() =>
    this.subCategoryPlaceholderByCategory[this.selectedCategory()] ?? 'Seleccionar'
  );

  readonly matchingRecords = signal<MatchingRecord[]>([]);

  readonly showMatchingTable = computed(() =>
    !!this.selectedCategory() && !!this.selectedSubCategory() && this.matchingRecords().length > 0
  );

  readonly matchingTableColumns = computed<string[]>(() => {
    const category = this.selectedCategory();
    switch (category) {
      case 'origen':
        return ['Canal', 'Origen', 'Comercio', 'PDV'];
      case 'comercio':
        return ['Canal', 'Origen', 'Comercio', 'PDV'];
      case 'pdv':
        return ['Canal', 'Origen', 'Comercio', 'PDV'];
      default:
        return [];
    }
  });

  private currentGifObjectUrl = '';

  constructor() {
    this.flowState.reset();

    this.categoryControl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((value) => {
      this.selectedCategory.set(value ?? '');
      this.subCategoryControl.setValue(null);
      this.selectedSubCategory.set('');
      this.matchingRecords.set([]);
      this.updateStep1Validity();
    });

    this.subCategoryControl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((value) => {
      this.selectedSubCategory.set(value ?? '');
      if (value) {
        this.loadMatchingRecords();
      } else {
        this.matchingRecords.set([]);
      }
      this.updateStep1Validity();
    });

    this.gifControl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.updateStep2Validity();
    });

    this.backgroundControl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.updateStep2Validity();
    });

    this.descriptionControl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.updateStep2Validity();
    });
  }

  onGifFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.gifControl.setValue(file?.name ?? '');
    this.revokeGifPreview();

    if (file) {
      const objectUrl = URL.createObjectURL(file);
      this.currentGifObjectUrl = objectUrl;
      this.selectedGifUrl.set(objectUrl);
    } else {
      this.selectedGifUrl.set('');
    }

    this.updateStep2Validity();
  }

  clearGifFile(input: HTMLInputElement, event?: Event): void {
    event?.stopPropagation();
    this.gifControl.setValue('');
    input.value = '';
    this.revokeGifPreview();
    this.selectedGifUrl.set('');
    this.updateStep2Validity();
  }

  hasGifFile(): boolean {
    return !!this.gifControl.value?.trim();
  }

  private updateStep1Validity(): void {
    const category = this.selectedCategory();
    const subCategory = this.selectedSubCategory();
    this.flowState.setStep1Valid(!!category && !!subCategory);
  }

  private updateStep2Validity(): void {
    const hasGif = !!this.gifControl.value.trim();
    const hasBackground = !!this.backgroundControl.value.trim();
    const hasDescription = !!this.descriptionControl.value.trim();
    this.flowState.setStep2Valid(hasGif && hasBackground && hasDescription);
  }

  private loadMatchingRecords(): void {
    const category = this.selectedCategory();
    const subCategory = this.selectedSubCategory();

    if (!category || !subCategory) {
      this.matchingRecords.set([]);
      return;
    }

    // TODO: Replace with actual API call
    this.matchingRecords.set([
      {
        canal: 'Sucursal',
        origen: subCategory.charAt(0).toUpperCase() + subCategory.slice(1),
        comercio: subCategory.charAt(0).toUpperCase() + subCategory.slice(1),
        pdv: ['Cartago', 'Curridabat', 'Escazú', 'Tibás'],
      },
    ]);

    this.flowState.setMatchCount(this.matchingRecords().length);
  }

  private getCommonOptions(...labels: string[]): SelectOption[] {
    return labels.map((label) => ({
      value: label.toLowerCase().replace(/\s+/g, '-'),
      label,
    }));
  }

  private revokeGifPreview(): void {
    if (this.currentGifObjectUrl) {
      URL.revokeObjectURL(this.currentGifObjectUrl);
      this.currentGifObjectUrl = '';
    }
  }
}
