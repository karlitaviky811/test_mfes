import { computed, effect, EnvironmentInjector, runInInjectionContext, signal } from '@angular/core';

export const defaultSidebarModule: MenuItem = {
  id: 0,
  appId: 100,
  parentId: null,
  codeMenu: 'ORIG',
  isFinal: 0,
  isLink: 0,
  label: 'Orginación',
  description: 'Creá, visualizá y gestioná solicitudes.',
  order: 1,
  section: 0,
  url: 'home',
  urlLink: null,
  iconCodeMenu: 'assets/icons/add_card.svg',
  optionName: null,
  type: 0,
  statusId: 1,
};


export const sidebarSelectedModule = signal<MenuItem>(defaultSidebarModule);
export type User = { id: string; name: string };
export type Theme = 'light' | 'dark';

const _user = signal<User | null>(null);
const _theme = signal<Theme>('light');
const _counter = signal<number>(0);

export const user = computed(() => _user());
export const isAuthenticated = computed(() => !!_user());
export const theme = computed(() => _theme());
export const counter = computed(() => _counter());

export function setupStateEffects(injector: EnvironmentInjector) {
  runInInjectionContext(injector, () => {
    effect(() => {
      try {
        localStorage.setItem('theme', _theme());
      } catch {
        // ignore storage issues
      }
    });

    effect(() => {
      try {
        const currentModule = sidebarSelectedModule();
        localStorage.setItem('sidebarSelectedModule', JSON.stringify(currentModule));
      } catch {

      }
    });

    try {
      const persistedTheme = localStorage.getItem('theme') as Theme | null;
      if (persistedTheme) {
        _theme.set(persistedTheme);
      }

      const persistedSidebar = localStorage.getItem('sidebarSelectedModule');
      if (persistedSidebar) {
        const parsed = JSON.parse(persistedSidebar) as MenuItem;
        sidebarSelectedModule.set(parsed);
      }
    } catch {
      // ignore storage issues
    }
  });
}

export function setUser(u: User | null) {
  _user.set(u);
}

export function setTheme(t: Theme) {
  _theme.set(t);
}

export function increment(by = 1) {
  _counter.update(value => value + by);
}

export function resetCounter() {
  _counter.set(0);
}



export interface MenuByAppRequest {
  appId: number;
  parentId: number | null;
  userId: number;
}

export interface MenuItem {
  id: number;
  appId: number;
  parentId: number | null;
  codeMenu: string;
  isFinal: number;
  isLink: number;
  label: string;
  description: string | null;
  order: number;
  section: number;
  url: string;
  urlLink: string | null;
  iconCodeMenu: string;
  optionName: string | null;
  type: number;
  statusId: number;
}

export interface MenuByAppResponse {
  menuList: MenuItem[];
}
