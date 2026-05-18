import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './frontend/src/app/features/dashboard/dashboard.component';
import { PortfolioComponent } from './frontend/src/app/features/portfolio/portfolio.component';
import { FavoritesComponent } from './frontend/src/app/features/favorites/favorites.component';
import { AlertsComponent } from './frontend/src/app/features/alerts/alerts.component';
import { LayoutComponent } from './frontend/src/app/shared/components/layout.component';
import { LoginComponent } from './frontend/src/app/modules/auth/login/login.component';
import { RegisterComponent } from './frontend/src/app/modules/auth/register/register.component';
import { ForgotPasswordComponent } from './frontend/src/app/modules/auth/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './frontend/src/app/modules/auth/reset-password/reset-password.component';
import { AuthGuard } from './frontend/src/app/core/auth/auth.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'reset-password', component: ResetPasswordComponent },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'portfolio', component: PortfolioComponent },
      { path: 'favorites', component: FavoritesComponent },
      { path: 'alerts', component: AlertsComponent },
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
