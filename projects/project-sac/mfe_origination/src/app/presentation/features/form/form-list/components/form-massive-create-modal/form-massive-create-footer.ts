import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import {
  ConfirmModalStore,
  FooterFlowStore,
  LibButtonComponent,
  ModalFooterActionsComponent,
  SideModalStore,
} from 'crdx-components';
import { FormMassiveCreateFlowStore } from './form-massive-create-flow.store';

@Component({
  selector: 'app-form-massive-create-footer',
  standalone: true,
  imports: [ModalFooterActionsComponent, LibButtonComponent],
  templateUrl: './form-massive-create-footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormMassiveCreateFooterComponent {
  private readonly sideModalStore = inject(SideModalStore);
  private readonly confirmModalStore = inject(ConfirmModalStore);
  private readonly footerFlowStore = inject(FooterFlowStore);
  readonly flowState = inject(FormMassiveCreateFlowStore);

  readonly primaryLabel = computed(() =>
    this.footerFlowStore.currentStep() < this.footerFlowStore.totalSteps() ? 'Continuar' : 'Guardar'
  );

  onCancel(): void {
    this.sideModalStore.closeSideModal();
  }

  onContinue(): void {
    if (this.footerFlowStore.currentStep() < this.footerFlowStore.totalSteps()) {
      this.footerFlowStore.advance();
      return;
    }

    const dialogRef = this.confirmModalStore.open(
      `¿Crear lote de ${this.flowState.batchSize()} formularios nuevos?`,
      'Guardar',
      '',
      '',
      '312px',
      'Cancelar'
    );

    dialogRef.closed.subscribe((result: unknown) => {
      if (result === true) {
        this.sideModalStore.closeSideModal({
          step: this.footerFlowStore.totalSteps(),
          saved: true,
          batch: this.flowState.batchSize(),
        });
      }
    });
  }
}
