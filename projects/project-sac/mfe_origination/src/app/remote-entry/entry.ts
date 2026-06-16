import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-mfe-origination-entry',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`,
  styles: [`
    :host {
      display: flex;
      flex-direction: column;
      height: 100vh;
      overflow: hidden;
      //padding: 1rem;
    }
    :host ::ng-deep > *:not(router-outlet) {
      flex: 1 1 0;
      min-height: 0;
      overflow: hidden;
    }
  `],
})
export class RemoteEntry {
  constructor() {
    const translate = inject(TranslateService);
    translate.setDefaultLang('es');
    translate.use('es');
  }
}
