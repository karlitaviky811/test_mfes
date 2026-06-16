import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ConfirmModalListItem, ConfirmModalStore, LibButtonComponent } from 'crdx-components';

@Component({
  selector: 'app-show-dialog-states',
  standalone: true,
  imports: [LibButtonComponent],
  templateUrl: './show-dialog-states.component.html',
  styleUrl: './show-dialog-states.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShowDialogStatesComponent {
  private readonly confirmModalStore = inject(ConfirmModalStore);

  private readonly baseList: ConfirmModalListItem[] = [
    { id: '1', label: 'List item', amount: '100+', selected: true },
    { id: '2', label: 'List item', amount: '100+', selected: true },
    { id: '3', label: 'List item', amount: '100+', selected: false },
  ];

  private readonly longList: ConfirmModalListItem[] = [
    ...this.baseList,
    { id: '4', label: 'List item', amount: '100+', selected: true },
    { id: '5', label: 'List item', amount: '100+', selected: false },
    { id: '6', label: 'List item', amount: '100+', selected: true },
    { id: '7', label: 'List item', amount: '100+', selected: false },
  ];

  openSimple(): void {
    this.confirmModalStore.openBasic('Basic dialog title', 'Action 1', 'Action 2');
  }

  openTitleAndDescription(): void {
    this.confirmModalStore.openWithDescription(
      'Dialog title',
      'A dialog is a type of modal window that appears in front of app content to provide critical information, or prompt for a decision to be made.',
      'Action 1',
      'Action 2'
    );
  }

  openWithIcon(): void {
    this.confirmModalStore.openWithIcon(
      'Dialog title',
      'A dialog is a type of modal window that appears in front of app content to provide critical information, or prompt for a decision to be made.',
      'Action 1',
      'Action 2',
      'check_box'
    );
  }

  openWithList(): void {
    this.confirmModalStore.openWithList(
      'Dialog title',
      'A dialog is a type of modal window that appears in front of app content to provide critical information, or prompt for a decision to be made.',
      this.baseList,
      'Action 1',
      'Action 2'
    );
  }

  openWithScrollableList(): void {
    this.confirmModalStore.openWithScrollableList(
      'Dialog title',
      'A dialog is a type of modal window that appears in front of app content to provide critical information, or prompt for a decision to be made.',
      this.longList,
      'Action 1',
      'Action 2',
      true
    );
  }
}
