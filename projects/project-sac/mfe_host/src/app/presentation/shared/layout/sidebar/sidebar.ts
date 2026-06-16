import { ChangeDetectionStrategy, Component, computed, effect, inject, linkedSignal, untracked } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { SideBarAnimationState } from '../../../core/menu/sidebar-animation-state';
import { MenuState } from '../../../core/menu/menu-state';
import { MenuItem } from '../../../../domain/models/menu';
import { MAIN_SIDEBAR_OPTIONS, defaultSidebarModule, sidebarSelectedModule } from '@mfe-workspace/lib-state';
import { SidebarComponent as LibSidebarComponent, SidebarNavItem } from 'crdx-components';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [LibSidebarComponent],
  template: `
    <lib-sidebar
      [items]="navItems()"
      [selectedId]="selectedId()"
      [showLabels]="isExpanded()"
      (itemSelected)="onItemSelected($event)"
    >
    </lib-sidebar>
  `,
  styleUrl: './sidebar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sidebar {
  private readonly router = inject(Router);
  private readonly menuState = inject(MenuState);
  private readonly sideBarAnimationState = inject(SideBarAnimationState);
  private readonly routerEvent = toSignal(this.router.events, { initialValue: null });

  readonly selectedModule = sidebarSelectedModule;
  readonly isExpanded = this.sideBarAnimationState.isExpanded;

  private readonly activeMenu = linkedSignal<MenuItem>(() => {
    const current = this.selectedModule();
    if (!current) {
      return defaultSidebarModule;
    }

    const match = MAIN_SIDEBAR_OPTIONS.find(option => option.url === current.url);
    return match ?? current;
  });
  readonly navItems = computed<SidebarNavItem[]>(() => [this.toNavItem(this.activeMenu())]);

  readonly selectedId = computed(() => this.activeMenu().url ?? null);

  constructor() {
    effect(() => {
      const event = this.routerEvent();
      if (event instanceof NavigationEnd) {
        const currentPath = event.urlAfterRedirects.split('?')[0];
        const match = MAIN_SIDEBAR_OPTIONS.find(option => currentPath.includes(option.url));
        untracked(() => {
          if (match) {
            this.updateSelection(match);
          } else if (!this.isHomePath(currentPath)) {
            this.resetToDefaultMenu();
          }
        });
      }
    });

    this.syncWithCurrentRoute();
  }

  onItemSelected(_item: SidebarNavItem): void {
    void this.router.navigate(['home']);
  }

  private updateSelection(menu: MenuItem): void {
    const current = this.selectedModule();
    if (current?.id === menu.id) {
      return;
    }

    const copy = { ...menu };
    this.selectedModule.set(copy);
    this.menuState.setMenuItem(copy);
    this.menuState.setActiveMenuTitle(menu.label);
  }

  private syncWithCurrentRoute(): void {
    const currentPath = this.router.url.split('?')[0];
    const match = MAIN_SIDEBAR_OPTIONS.find(option => currentPath.includes(option.url));
    if (match) {
      this.updateSelection(match);
    } else if (!this.isHomePath(currentPath)) {
      this.resetToDefaultMenu();
    }
  }

  private isHomePath(path: string): boolean {
    return path === '/' || path === '/home' || path === '';
  }

  private resetToDefaultMenu(): void {
    const fallback = { ...defaultSidebarModule };
    this.selectedModule.set(fallback);
    this.menuState.setMenuItem(fallback);
    this.menuState.setActiveMenuTitle(fallback.label);
  }

  private toNavItem(menu: MenuItem): SidebarNavItem {
    return {
      id: menu.url,
      label: 'Originación',
      ariaLabel: 'Originación',
      icon: '',
      iconPath: 'assets/icons/add_card.svg',
    };
  }
}
