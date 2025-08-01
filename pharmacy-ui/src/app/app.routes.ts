import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { DashboardComponent } from './dashboard/alerts/alerts.component';
import { MedicineListComponent } from './medicine/medicine-list/medicine-list.component';
import { MedicineFormComponent } from './medicine/medicine-form/medicine-form.component';
import { OrderListComponent } from './orders/order-list/order-list.component';
import { OrderCreateComponent } from './orders/order-create/order-create.component';
import { UploadComponent } from './prescriptions/upload/upload.component';
import { ListComponent } from './prescriptions/list/list.component';


export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'medicines', component: MedicineListComponent },
  { path: 'medicines/form', component: MedicineFormComponent },
  {
  path: 'orders',
  component: OrderListComponent
    },
    {
    path: 'orders/create',
    component: OrderCreateComponent
    },
    { path: 'prescriptions/upload', component: UploadComponent },
  { path: 'prescriptions/list', component: ListComponent },

  // Add more routes as needed
];
