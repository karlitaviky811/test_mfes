import { ChangeDetectionStrategy, Component, inject, input, OnInit, signal, WritableSignal } from '@angular/core';
import { MenuItem } from '../../../../domain/models/menu';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { SideBarAnimationState } from '../../../core/menu/sidebar-animation-state';
import { MenuState } from '../../../core/menu/menu-state';
import { sidebarSelectedModule } from '@mfe-workspace/lib-state';

@Component({
  selector: 'app-button-sidebar',
  imports: [RouterLink],
  template: `<button
  (click)="activateMenuTitle(menuItem().label)"
  [routerLink]="[menuItem().url]"
  class="button-sidebar"
  [class.expanded]="isExpanded()"
  [class.collapsed]="!isExpanded()"
  [class.active]="isForcedActive()">
  <svg class="sidebar-icon" xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30" fill="none">
    <path
      d="M6.77792 23.4167H9.55542V14.9446H6.77792V23.4167ZM20.4446 23.4167H23.2221V6.19458H20.4446V23.4167ZM13.6113 23.4167H16.3888V18.4721H13.6113V23.4167ZM13.6113 14.9446H16.3888V12.1667H13.6113V14.9446ZM2.77792 30C2.02792 30 1.37736 29.7246 0.82625 29.1737C0.275417 28.6226 0 27.9721 0 27.2221V2.77792C0 2.02792 0.275417 1.37736 0.82625 0.826251C1.37736 0.275417 2.02792 0 2.77792 0H27.2221C27.9721 0 28.6226 0.275417 29.1737 0.826251C29.7246 1.37736 30 2.02792 30 2.77792V27.2221C30 27.9721 29.7246 28.6226 29.1737 29.1737C28.6226 29.7246 27.9721 30 27.2221 30H2.77792ZM2.77792 27.2221H27.2221V2.77792H2.77792V27.2221Z"
    />
  </svg>
  @if(isExpanded()) {
    <p>{{menuItem().label}}</p>
  }
</button>`,
  styleUrl: './button-sidebar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonSidebar implements OnInit {
  sideBarAnimationState = inject(SideBarAnimationState)
  menuItem = input.required<MenuItem>();
  menuState = inject(MenuState);
  isForcedActive = signal<boolean>(true);
  selectedModule = sidebarSelectedModule;
  isActive = true;
  private readonly router = inject(Router);

  isExpanded: WritableSignal<boolean> = this.sideBarAnimationState.isExpanded;

  activateMenuTitle(title: string) {
    console.log('Activating menu title:', this.menuItem);
    this.menuState.setMenuItem(this.menuItem());
    this.menuState.setActiveMenuTitle(title);
  }

  ngOnInit() {
    this.router.events.subscribe(() => {
      this.isActive = this.router.isActive(this.menuItem().url, { paths: 'exact', queryParams: 'ignored', fragment: 'ignored', matrixParams: 'ignored' });
    });
  }


}
