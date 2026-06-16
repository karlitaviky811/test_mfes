import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import {
  ConfirmModalStore,
  LibButtonComponent,
  ModalFooterActionsComponent,
  SideModalStore,
} from 'crdx-components';
import { TranslateModule } from '@ngx-translate/core';
import { EditUserFlowStore } from './edit-user-flow.store';

@Component({
  selector: 'app-edit-user-footer',
  standalone: true,
  imports: [ModalFooterActionsComponent, LibButtonComponent, TranslateModule],
  templateUrl: './edit-user-footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditUserFooterComponent {
  private readonly sideModalStore = inject(SideModalStore);
  private readonly confirmModalStore = inject(ConfirmModalStore);
  private readonly flowStore = inject(EditUserFlowStore);
  readonly primaryLabel = computed(() =>
    this.flowStore.currentStep() < this.flowStore.totalSteps ? 'NEXT' : 'SAVE'
  );

  onCancel(): void {
    this.sideModalStore.closeSideModal();
  }

  onContinue(): void {
    if (this.flowStore.currentStep() < this.flowStore.totalSteps) {
      this.flowStore.advance();
      return;
    }
    const dialogRef = this.confirmModalStore.open(
      '¿Guardar cambios?',
      'Guardar',
      '',
      '',
      'max-content',
      'Cancelar',
    );

    dialogRef.closed.subscribe((result: unknown) => {
      if (result === true) {
        this.sideModalStore.closeSideModal({ step: this.flowStore.totalSteps, saved: true });
      }
    });
  }
}

