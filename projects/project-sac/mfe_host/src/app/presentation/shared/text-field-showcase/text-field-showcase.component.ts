import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  MatIcon,
  MatIconRegistry,
} from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { LibTextFieldComponent } from 'crdx-components';
@Component({
  selector: 'app-text-field-showcase',
  standalone: true,
  imports: [
    LibTextFieldComponent,
    ReactiveFormsModule,
  ],
  templateUrl: './text-field-showcase.component.html',
  styleUrl: './text-field-showcase.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextFieldShowcaseComponent {
  readonly filledValue = 'Input';
  readonly outlinedValue = 'Input';
  readonly matIconRegistry = inject(MatIconRegistry);
  readonly domSanitizer = inject(DomSanitizer);
  readonly emailFormControl = new FormControl('', [
    Validators.required,
    Validators.email,
  ]);
  readonly form = new FormGroup({
    lastname: new FormControl({ value: '', disabled: true }, []),
    filledControl: new FormControl('', [Validators.required, Validators.minLength(5)]),
    outlinedControl: new FormControl('', [Validators.required, Validators.minLength(5)]),
    usernameFilled: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
    ]),
    usernameOutlined: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
    ]),
  });
  constructor() {}

  ngOnInit(): void {
    this.matIconRegistry.addSvgIcon(
      'info-circle',
      this.domSanitizer.bypassSecurityTrustResourceUrl(
        'assets/icons/info-circle.svg',
      ),
    );

    this.matIconRegistry.addSvgIcon(
      'error-circle',
      this.domSanitizer.bypassSecurityTrustResourceUrl(
        'assets/icons/error-circle.svg',
      ),
    );
  }

  get usernameFilled() {
    return this.form.get('usernameFilled') as FormControl;
  }

  get usernameOutlined() {
    return this.form.get('usernameOutlined') as FormControl;
  }

  get filledControl() {
    return this.form.get('filledControl') as FormControl;
  }

  search() {
    console.log('Search value:', this.filledValue);
  }

  get lastName() {
    return this.form.get('lastname') as FormControl;
  }

  hasExistingError(control: FormControl): boolean {
    return (control.dirty || control.touched) && control.invalid;
  }

  hasMinLengthError(control: FormControl): boolean {
    return this.hasExistingError(control) && !!control.errors?.['minlength'];
  }

  getErrorMessage(control: FormControl): string | null {
    if (!this.hasExistingError(control)) {
      return null;
    }
    if (control.errors?.['minlength']) {
      return 'Mínimo 5 caracteres';
    }
    if (control.errors?.['required']) {
      return 'El campo es requerido';
    }
    return null;
  }

}
