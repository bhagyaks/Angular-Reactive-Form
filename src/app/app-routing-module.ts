import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { ReservationList } from './reservation-list/reservation-list';
import { ReservationForm } from './reservation-form/reservation-form';

const routes: Routes = [
  {
    path: 'home',
    component: Home,
  },
  {
    path: 'list',
    component: ReservationList,
  },
  {
    path: 'new',
    component: ReservationForm,
  },
  {
    path: 'edit/:id',
    component: ReservationForm,
  },
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: '/home',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
