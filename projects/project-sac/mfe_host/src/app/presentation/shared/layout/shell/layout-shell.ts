import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  WritableSignal,
  inject,
  signal,
} from '@angular/core';
import {
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationStart,
  Router,
  RouterModule,
} from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Header } from '../header/header';
import { Sidebar } from '../sidebar/sidebar';
import { SideBarAnimationState } from '../../../core/menu/sidebar-animation-state';

@Component({
  selector: 'app-layout-shell',
  standalone: true,
  imports: [Header, Sidebar, RouterModule, MatProgressBarModule],
  templateUrl: './layout-shell.html',
  styleUrl: './layout-shell.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LayoutShell implements AfterViewInit {
  private readonly sideBarAnimationState = inject(SideBarAnimationState);
  private readonly router = inject(Router);

  readonly isExpanded: WritableSignal<boolean> = this.sideBarAnimationState.isExpanded;
  readonly ready = signal(false);
  readonly isNavigating = signal(!!this.router.getCurrentNavigation());

  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.isNavigating.set(true);
      } else if (
        event instanceof NavigationEnd ||
        event instanceof NavigationError ||
        event instanceof NavigationCancel
      ) {
        this.isNavigating.set(false);
      }
    });
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.ready.set(true), 0);
  }
}
