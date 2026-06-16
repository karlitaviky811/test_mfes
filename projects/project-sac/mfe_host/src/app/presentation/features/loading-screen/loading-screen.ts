import { Component, input, InputSignal } from '@angular/core';

@Component({
  selector: 'app-loading-screen',
  imports: [],
  templateUrl: './loading-screen.html',
  styleUrl: './loading-screen.scss'
})
export class LoadingScreen  {
  readonly isVisible:InputSignal<boolean> = input(true);

}
