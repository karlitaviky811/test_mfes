import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LibListItemComponent, LibListItemData, LibButtonComponent } from 'crdx-components';
import { MatIconModule } from '@angular/material/icon';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { inject } from '@angular/core';

interface ImportMassiveModalData {
  duplicates?: string[];
  itemIcon?: string;
}

@Component({
  selector: 'app-import-massive-modal',
  standalone: true,
  imports: [CommonModule, LibListItemComponent, LibButtonComponent, MatIconModule],
  templateUrl: './import-massive-modal.html',
  styleUrl: './import-massive-modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImportMassiveModal {
  private readonly dialogData = inject(DIALOG_DATA, { optional: true }) as ImportMassiveModalData | null;
  private readonly dialogRef = inject(DialogRef<boolean>, { optional: true });

  readonly duplicates = input<string[] | null>(null);
  readonly itemIcon = input<string | null>(null);
  readonly closed = output<void>();

  readonly duplicateItems = computed<LibListItemData[]>(() => {
    const source = this.duplicates() ?? this.dialogData?.duplicates ?? [];
    const cleanDuplicates = source.filter((value) => value.trim().length > 0);
    return cleanDuplicates.map((duplicate, index) => ({
      id: `${index}-${duplicate}`,
      label: duplicate,
    }));
  });

  readonly resolvedItemIcon = computed(() => this.itemIcon() ?? this.dialogData?.itemIcon ?? 'error_outline');

  closeModal() {
    if (this.dialogRef) {
      this.dialogRef.close(false);
      return;
    }
    this.closed.emit();
  }

  onConfirm() {
    if (this.dialogRef) {
      this.dialogRef.close(true);
      return;
    }
    this.closed.emit();
  }
}
