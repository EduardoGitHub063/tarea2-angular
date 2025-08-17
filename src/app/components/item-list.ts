import { Component } from '@angular/core';
import { ItemForm, Item } from './item-form';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'item-list',
  standalone: true,
  imports: [ItemForm, CommonModule],  // Necesario para usar *ngFor y *ngIf
  templateUrl: './item-list.html',
  styleUrls: ['./item-list.css']
})
export class ItemList {
  items: Item[] = [];

  agregarItem(event: Item) {
    this.items.push(event);
  }

  borrar(item: Item) {
    this.items = this.items.filter(i => i !== item);
  }

  upvote(item: Item) {
    item.votosPos += 1;
  }

  downvote(item: Item) {
    item.votosNeg += 1;
  }
}


