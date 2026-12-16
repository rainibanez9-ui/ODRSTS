import { Routes } from '@angular/router';
import { Product } from './component-product/component-product';

export const routes: Routes = [
  { path: '', redirectTo: 'product', pathMatch: 'full' },
  { path: 'product', component: Product },
  { path: '**', redirectTo: 'product' },
];
