import { Component, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { MAIN_SIDEBAR_OPTIONS, sidebarSelectedModule } from '@mfe-workspace/lib-state';
import { Router } from '@angular/router';
import { LibCardComponent } from 'crdx-components';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [LibCardComponent],
  template: `<main class="body">
    <div class="app-typography-headline-medium">
      <span>Originación</span>
    </div>
    <div style="display:flex; flex-wrap: wrap;gap: 32px;padding-top: 1rem;">
        @for (cardItem of cardItems; track $index) {
          <div style="width: 20.5rem;">
          <lib-card
            [title]="cardItem.title"
            [leadingIcon]="cardItem.icon"
            leadingContainerSize="2.5rem"
            leadingIconSize="2.08331rem"
            leadingKind="icon"
            [active]="isActive(cardItem.link)"
            variant="outlined"
            (cardClick)="onCardClick(cardItem)"
          />
          </div>
        }
    </div>
  </main>`,
  styleUrl: './welcome.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WelcomeComponent implements OnInit {
  selectedModule = sidebarSelectedModule;

  cardItems = MAIN_SIDEBAR_OPTIONS.map(option => ({
    title: option.label,
    description: option.description,
    icon: option.iconCodeMenu,
    link: option.url,
    active: false,
  }));

  constructor(private readonly router: Router) {}

  isActive(link: string): boolean {
    return this.selectedModule().url === link;
  }

  onCardClick(card: any) {
    this.setSidebarModule(card);
    this.router.navigate([card.link]);
  }

  private setSidebarModule(card: any) {
    const menu = MAIN_SIDEBAR_OPTIONS.find(option => option.url === card.link);
    if (menu) {
      sidebarSelectedModule.set(menu);
    }
  }

  ngOnInit() {
    console.log('WelcomeComponent initialized with cards:', this.cardItems);
  }
}
