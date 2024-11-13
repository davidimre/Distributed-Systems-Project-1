import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserComponent } from './components/user/user.component';
import { LoginComponent } from './components/login/login.component';
import { DeviceComponent } from './components/device/device.component';
import { RestrictedComponent } from './components/restricted/restricted.component';
import { AuthGuard } from './auth.guard';

const routes: Routes = [
  { path: 'devices', component: DeviceComponent, canActivate: [AuthGuard] },
  { path: 'login', component: LoginComponent },
  { path: 'users', component: UserComponent },
  { path: 'restricted', component: RestrictedComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
