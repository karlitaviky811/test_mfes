import { computed, inject, Injectable, signal } from '@angular/core';
import { FooterFlowStore } from 'crdx-components';

@Injectable({ providedIn: 'root' })
export class FormMassiveCreateFlowStore {
  private readonly footerFlowStore = inject(FooterFlowStore);

  readonly step1Valid = signal(false);
  readonly step2Valid = signal(false);
  readonly batchSize = signal(32);

  readonly isCurrentStepValid = computed(() =>
    this.footerFlowStore.currentStep() === 1 ? this.step1Valid() : this.step2Valid()
  );

  reset(): void {
    this.step1Valid.set(false);
    this.step2Valid.set(false);
    this.batchSize.set(32);
  }

  setStep1Valid(isValid: boolean): void {
    this.step1Valid.set(isValid);
  }

  setStep2Valid(isValid: boolean): void {
    this.step2Valid.set(isValid);
  }

  setBatchSize(total: number): void {
    this.batchSize.set(Math.max(1, total));
  }
}
