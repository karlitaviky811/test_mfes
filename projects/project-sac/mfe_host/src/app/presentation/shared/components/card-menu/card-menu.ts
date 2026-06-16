import { ChangeDetectionStrategy, Component, Input, Output, EventEmitter } from '@angular/core';
import { NgClass } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CardMenuItem } from '../../../../domain/models/card-menu';
import { sidebarSelectedModule } from '@mfe-workspace/lib-state';

@Component({
  selector: 'app-card-menu',
  standalone: true,
  imports: [RouterLink, NgClass],
  template: `<div class="card" routerLinkActive="active"
    [ngClass]="isActive() ? 'card-active' : 'card-inactive'"
    [routerLink]="cardItem.link" (click)="onCardClick()">
    <div class="card__content">
      <span class="card__title">{{ cardItem.title }}</span>
    </div>
    <div class="card__icon" aria-hidden="true">
      @if(cardItem.icon.endsWith('.svg')) {
        <img [src]="cardItem.icon" alt="" />
      } @else {
        <svg [attr.viewBox]="cardItem.icon || '0 0 24 24'" width="32" height="32">
          <g [attr.fill]="isActive() ? '#fff' : '#222'" [innerHTML]="cardItem.icon"></g>
        </svg>
      }
    </div>
  </div>`,
  styleUrl: './card-menu.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardMenu {
  @Input() cardItem!: CardMenuItem;
  @Output() cardEvent = new EventEmitter<CardMenuItem>();
  selectedModule = sidebarSelectedModule;
  constructor(private router: Router) { }

  isActive(): boolean {
    return this.selectedModule().url === this.cardItem.link;
  }

  onCardClick() {
    sidebarSelectedModule.set({
      id: 0,
      appId: 100,
      parentId: null,
      codeMenu: 'DYNAMIC',
      isFinal: 1,
      isLink: 1,
      label: this.cardItem.title,
      description: this.cardItem.description,
      order: 1,
      section: 0,
      url: this.cardItem.link,
      urlLink: null,
      iconCodeMenu: this.cardItem.icon,
      optionName: null,
      type: 0,
      statusId: 1,
    });
    this.cardEvent.emit(this.cardItem);
    this.router.navigate([this.cardItem.link]);
  }
}
