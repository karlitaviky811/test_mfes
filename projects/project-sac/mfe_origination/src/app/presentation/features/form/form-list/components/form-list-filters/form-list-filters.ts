import { ChangeDetectionStrategy, Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import {
  LibButtonComponent,
  LibSelectFieldComponent,
  LibSelectOption,
} from 'crdx-components';
import { TranslateModule } from '@ngx-translate/core';

export interface FormListFiltersForm {
  primary: string | null;
  channel: string | null;
  origin: string | null;
  pdv: string | null;
  ownerPDV: string[];
  medium: string[]; // multiple
  url: string | null;
}

@Component({
  selector: 'app-form-list-filters',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    LibButtonComponent,
    LibSelectFieldComponent,
    TranslateModule,
  ],
  templateUrl: './form-list-filters.html',
  styleUrl: './form-list-filters.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormListFilters {
  @Output() filterClick = new EventEmitter<void>();

  readonly selectOptions: LibSelectOption[] = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
    { value: 'option4', label: 'Option 4' },
    { value: 'option5', label: 'Option 5' },
    { value: 'option6', label: 'Option 6' },
    { value: 'option7', label: 'Option 7' },
    { value: 'option8', label: 'Option 8' },
    { value: 'option9', label: 'Option 9' },
    { value: 'option10', label: 'Option 10' },
    { value: 'option11', label: 'Option 11' },
    { value: 'option12', label: 'Option 12' },
    { value: 'option13', label: 'Option 13' },
    { value: 'option14', label: 'Option 14' },
    { value: 'option15', label: 'Option 15' },
    { value: 'option16', label: 'Option 16' },
    { value: 'option17', label: 'Option 17' },
    { value: 'option18', label: 'Option 18' },
    { value: 'option19', label: 'Option 19' },
    { value: 'option20', label: 'Option 20' },
  ];

  readonly filtersForm: FormGroup<{
    primary: FormControl<string | null>;
    channel: FormControl<string | null>;
    origin: FormControl<string | null>;
    pdv: FormControl<string | null>;
    ownerPDV: FormControl<string[]>;
    medium: FormControl<string[]>;
    url: FormControl<string | null>;
  }>;

  constructor(private readonly fb: FormBuilder) {
    this.filtersForm = this.fb.group({
      primary: this.fb.control<string | null>(null),
      channel: this.fb.control<string | null>(null),
      origin: this.fb.control<string | null>(null),
      pdv: this.fb.control<string | null>(null),
      ownerPDV: this.fb.control<string[]>([], { nonNullable: true }),
      medium: this.fb.control<string[]>([], { nonNullable: true }),
      url: this.fb.control<string | null>(null),
    });
  }

  clearFilters(): void {
    this.filtersForm.reset({
      primary: null,
      channel: null,
      origin: null,
      pdv: null,
      ownerPDV: [],
      medium: [],
      url: null,
    });
  }
}
