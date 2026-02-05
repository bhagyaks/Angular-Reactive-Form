import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Home } from './home';
import { AppRoutingModule } from '../app-routing-module';

@NgModule({
  declarations: [Home],
  imports: [CommonModule, AppRoutingModule],
  exports: [Home],
})
export class HomeModule {}
