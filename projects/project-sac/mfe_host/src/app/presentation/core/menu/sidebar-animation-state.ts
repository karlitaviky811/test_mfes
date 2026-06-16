import { Injectable, signal, WritableSignal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SideBarAnimationState {
  
  isExpanded:WritableSignal<boolean> = signal(true);

    constructor() { }

  toggleExpanded(): void {
    this.isExpanded.set(!this.isExpanded());
    //Fozar cambio
  }


}