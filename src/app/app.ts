import { Component, signal } from '@angular/core';
import { ItemList } from './components/item-list';

@Component({
  selector: 'app-root',
  imports: [ItemList],  // Solo lo que vas a usar en el template
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tarea2');
}

