import { ApplicationConfig } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';

import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
// Add this when you have dashboard component
// import { DashboardComponent } from './dashboard/dashboard.component';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  // { path: 'dashboard', component: DashboardComponent }
];

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes)]
};
