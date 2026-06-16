import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class EditUserFlowStore {
  readonly totalSteps = 6;
  readonly currentStep = signal(1);

  reset(): void {
    this.currentStep.set(1);
  }

  advance(): void {
    if (this.currentStep() < this.totalSteps) {
      this.currentStep.update((step) => step + 1);
    }
  }

  retreat(): void {
    if (this.currentStep() > 1) {
      this.currentStep.update((step) => step - 1);
    }
  }
}

