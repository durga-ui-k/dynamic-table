import { Routes } from '@angular/router';
import { TableViewComponent } from './table-view/table-view.component';
import { DetailsViewComponent } from './details-view/details-view.component';

export const routes: Routes = [
  { path: '', redirectTo: '/table', pathMatch: 'full' },
  { path: 'table', component: TableViewComponent },
  { path: 'details/:id', component: DetailsViewComponent },
];