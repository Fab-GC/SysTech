import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { LoginComponent } from './modules/pages/login/login.component';
import { AuthRedirectGuard } from './guards/auth-redirect.guard';
import { ProxComponent } from './modules/pages/prox/prox.component';
import { DeliveryFormComponent } from './modules/pages/delivery-form/delivery-form.component';
import { DeliveryListComponent } from './modules/pages/delivery-list/delivery-list.component';
import { ServicesListComponent } from './modules/pages/services-list/services-list.component';
import { ServicesFormComponent } from './modules/pages/services-form/services-form.component';
import { ClientFormComponent } from './modules/pages/client-form/client-form.component';
import { IndexComponent } from './modules/pages/index/index.component';

const routes: Routes = [
  {
    path: 'register',
    component: ServicesFormComponent,
    canActivate: [AuthGuard],
  },
  { path: 'client', component: ClientFormComponent, canActivate: [AuthGuard] },
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [AuthRedirectGuard],
  },
  { path: 'prox', component: ProxComponent },
  { path: 'list-services', component: ServicesListComponent },
  {
    path: 'register-delivery',
    component: DeliveryFormComponent,
    canActivate: [AuthGuard],
  },
  {
    path: 'list-delivery',
    component: DeliveryListComponent,
    canActivate: [AuthGuard],
  },
  { path: '', component: IndexComponent },
  { path: 'principal', component: IndexComponent },
  { path: '**', component: IndexComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
