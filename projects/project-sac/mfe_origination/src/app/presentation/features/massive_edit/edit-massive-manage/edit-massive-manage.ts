import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-edit-massive-manage',
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`,
  styleUrl: './edit-massive-manage.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditMassiveManageComponent { }
