import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { PriceBadgeComponent } from './frontend/src/app/shared/components/price-badge.component';
import { CoinAvatarComponent } from './frontend/src/app/shared/components/coin-avatar.component';
import { StatCardComponent } from './frontend/src/app/shared/components/stat-card.component';
import { SectionHeaderComponent } from './frontend/src/app/shared/components/section-header.component';
import { EmptyStateComponent } from './frontend/src/app/shared/components/empty-state.component';
import { LoadingSkeletonComponent } from './frontend/src/app/shared/components/loading-skeleton.component';
import { ThemeToggleComponent } from './frontend/src/app/shared/components/theme-toggle.component';
import { LanguageSelectorComponent } from './frontend/src/app/shared/components/language-selector.component';
import { LayoutComponent } from './frontend/src/app/shared/components/layout.component';
import { DashboardComponent } from './frontend/src/app/features/dashboard/dashboard.component';
import { PortfolioComponent } from './frontend/src/app/features/portfolio/portfolio.component';
import { FavoritesComponent } from './frontend/src/app/features/favorites/favorites.component';
import { AlertsComponent } from './frontend/src/app/features/alerts/alerts.component';
import { AppComponent } from './frontend/src/app/app.component';
import { CurrencyFormatPipe } from './frontend/src/app/shared/pipes/currency-format.pipe';
import { JwtInterceptor } from './frontend/src/app/core/interceptors/jwt.interceptor';
import { ErrorInterceptor } from './frontend/src/app/core/interceptors/error.interceptor';
import { TranslatePipe } from './frontend/src/app/shared/pipes/translate.pipe';
import { LoginComponent } from './frontend/src/app/modules/auth/login/login.component';
import { RegisterComponent } from './frontend/src/app/modules/auth/register/register.component';
import { ForgotPasswordComponent } from './frontend/src/app/modules/auth/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './frontend/src/app/modules/auth/reset-password/reset-password.component';

import { ToastContainerComponent } from './frontend/src/app/shared/components/toast-container.component';

@NgModule({
  declarations: [
    AppComponent,
    PriceBadgeComponent,
    CoinAvatarComponent,
    StatCardComponent,
    SectionHeaderComponent,
    EmptyStateComponent,
    LoadingSkeletonComponent,
    ThemeToggleComponent,
    LanguageSelectorComponent,
    LayoutComponent,
    DashboardComponent,
    PortfolioComponent,
    FavoritesComponent,
    AlertsComponent,
    LoginComponent,
    RegisterComponent,
    ForgotPasswordComponent,
    ResetPasswordComponent,
    TranslatePipe,
    CurrencyFormatPipe,
    ToastContainerComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    CommonModule,
    HttpClientModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
