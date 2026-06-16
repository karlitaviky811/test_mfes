import { Injectable, signal, WritableSignal } from '@angular/core';
import { MenuItem } from '../../../domain/models/menu';


@Injectable({
  providedIn: 'root'
})
export class MenuState {
  
  activeMenuTitle:WritableSignal<string> = signal('');
  menuItem:WritableSignal<MenuItem | null> = signal(null);

  constructor() { }

  setActiveMenuTitle(title: string): void {
    this.activeMenuTitle.set(title);
  }

  setMenuItem(item: MenuItem): void {
    this.menuItem.set(item);
  }


}
