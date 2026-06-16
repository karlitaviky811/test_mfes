import {
  Component,
  EnvironmentInjector,
  inject,
  signal,
  WritableSignal,
} from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { MenuItem, setupStateEffects } from '@mfe-workspace/lib-state';
import { registerUiIcons } from 'crdx-components';
import { TranslateService } from '@ngx-translate/core';

@Component({
  standalone: true,
  imports: [RouterModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'mfe_host';

  private readonly translate = inject(TranslateService);
  private readonly injector = inject(EnvironmentInjector);
  private readonly matIconRegistry = inject(MatIconRegistry);
  private readonly domSanitizer = inject(DomSanitizer);
  readonly menuData: WritableSignal<MenuItem[]> = signal([]);

  constructor() {
    setupStateEffects(this.injector);
    this.translate.setDefaultLang('es');
    this.translate.use('es');
    registerUiIcons(this.matIconRegistry, this.domSanitizer);
  }
}
