import { computed, inject, Injectable, signal } from '@angular/core';
import { FooterFlowStore } from 'crdx-components';

@Injectable({ providedIn: 'root' })
export class FormMassiveEditFlowStore {
  private readonly footerFlowStore = inject(FooterFlowStore);

  readonly step1Valid = signal(false);
  readonly step2Valid = signal(false);
  readonly matchCount = signal(0);

  readonly isCurrentStepValid = computed(() =>
    this.footerFlowStore.currentStep() === 1 ? this.step1Valid() : this.step2Valid()
  );

  reset(): void {
    this.step1Valid.set(false);
    this.step2Valid.set(false);
    this.matchCount.set(0);
  }

  setStep1Valid(isValid: boolean): void {
    this.step1Valid.set(isValid);
  }

  setStep2Valid(isValid: boolean): void {
    this.step2Valid.set(isValid);
  }

  setMatchCount(count: number): void {
    this.matchCount.set(Math.max(0, count));
  }
}
