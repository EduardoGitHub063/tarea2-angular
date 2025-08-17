import { Routes } from '@angular/router';
import { ItemList } from './components/item-list';
import { ItemForm } from './components/item-form';

export const routes: Routes = [
  { path: '', redirectTo: 'listado', pathMatch: 'full' },
  { path: 'listado', component: ItemList },
  { path: 'agregar', component: ItemForm }
];

