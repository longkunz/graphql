import { Routes } from '@angular/router';
import { VehicleDetailPage } from './features/vehicles/pages/vehicle-detail.page';
import { VehicleListPage } from './features/vehicles/pages/vehicle-list.page';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'vehicles'
  },
  {
    path: 'vehicles',
    component: VehicleListPage
  },
  {
    path: 'vehicles/:id',
    component: VehicleDetailPage
  },
  {
    path: '**',
    redirectTo: 'vehicles'
  }
];
