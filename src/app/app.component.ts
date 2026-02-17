import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NaviComponent } from './parts/navi/navi.component';

@Component({
  selector: 'app-root',
  imports: [NaviComponent, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('new-app');
}
