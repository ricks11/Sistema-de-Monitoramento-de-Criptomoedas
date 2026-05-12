import { Component } from '@angular/core';
import { AuthService } from '../../../../core/auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  template: `
    <div class="bg-login-gradient min-h-screen flex items-center justify-center relative font-body-lg text-on-surface antialiased selection:bg-primary-container selection:text-on-primary-container">
      <!-- External UI (Top Right) -->
      <div class="absolute top-md right-md flex items-center gap-sm z-50">
        <button class="flex items-center gap-xs px-sm py-xs rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant font-label text-label">
          <span class="material-symbols-outlined text-[18px]">language</span>
          PT
        </button>
        <button (click)="toggleTheme()" aria-label="Toggle Dark Mode" class="flex items-center justify-center p-xs rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant">
          <span class="material-symbols-outlined text-[20px]">{{ isDark ? 'light_mode' : 'dark_mode' }}</span>
        </button>
      </div>

      <!-- Main Container -->
      <div class="w-full max-w-[400px] px-md">
        <!-- Logo + App Name -->
        <div class="flex flex-col items-center mb-xl text-center">
          <div class="w-12 h-12 rounded bg-primary-container flex items-center justify-center shrink-0 mb-md shadow-sm">
            <span class="material-symbols-outlined text-on-primary-container text-[28px]">monitoring</span>
          </div>
          <h1 class="font-h2 text-h2 text-primary mb-xs">CryptoMonitor</h1>
          <p class="font-body-sm text-body-sm text-on-surface-variant">Monitorize o mercado em tempo real</p>
        </div>

        <!-- Login Card -->
        <div class="bg-surface-container dark:bg-surface-container-low border border-outline-variant/20 rounded-[16px] p-xl shadow-lg shadow-black/5 relative overflow-hidden backdrop-blur-sm">
          <div class="mb-lg">
            <h2 class="font-h3 text-h3 text-on-surface mb-xs">Iniciar Sessão</h2>
            <p class="font-body-sm text-body-sm text-on-surface-variant">Bem-vindo de volta</p>
          </div>

          <form (submit)="onSubmit($event)" class="flex flex-col gap-md">
            <!-- Email Input -->
            <div class="relative group">
              <div class="absolute inset-y-0 left-0 pl-sm flex items-center pointer-events-none">
                <span class="material-symbols-outlined text-on-surface-variant group-focus-within:text-primary transition-colors text-[20px]">mail</span>
              </div>
              <input name="email" [(ngModel)]="email" class="block w-full pl-[36px] pr-sm py-sm bg-surface border border-outline-variant rounded-lg font-body-sm text-body-sm text-on-surface focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-on-surface-variant/50" placeholder="Email" type="email" required/>
            </div>

            <!-- Password Input -->
            <div class="relative group">
              <div class="absolute inset-y-0 left-0 pl-sm flex items-center pointer-events-none">
                <span [class]="error ? 'text-error' : 'text-on-surface-variant group-focus-within:text-primary'" class="material-symbols-outlined transition-colors text-[20px]">lock</span>
              </div>
              <input name="password" [(ngModel)]="password" [type]="showPassword ? 'text' : 'password'" [class.border-error]="error" class="block w-full pl-[36px] pr-[40px] py-sm bg-surface border border-outline-variant rounded-lg font-body-sm text-body-sm text-on-surface focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" placeholder="Password" required/>
              <button (click)="showPassword = !showPassword" class="absolute inset-y-0 right-0 pr-sm flex items-center text-on-surface-variant hover:text-on-surface transition-colors" tabindex="-1" type="button">
                <span class="material-symbols-outlined text-[20px]">{{ showPassword ? 'visibility_off' : 'visibility' }}</span>
              </button>
            </div>
            
            <p *ngIf="error" class="font-label text-label text-error mt-[-8px]">{{ errorMessage }}</p>

            <!-- Row: Remember me + Forgot Password -->
            <div class="flex items-center justify-between mt-sm mb-sm">
              <label class="flex items-center gap-sm cursor-pointer group">
                <input class="w-4 h-4 rounded-sm border-outline-variant bg-surface text-primary focus:ring-primary/20 focus:ring-offset-0 focus:ring-2 cursor-pointer transition-colors checked:bg-primary checked:border-primary" type="checkbox"/>
                <span class="font-body-sm text-body-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Lembrar-me</span>
              </label>
              <a class="font-body-sm text-body-sm text-primary hover:text-primary-fixed-dim transition-colors hover:underline underline-offset-4" href="#">Esqueci a password</a>
            </div>

            <!-- Primary Button -->
            <button *ngIf="!isLoading" class="w-full h-[44px] bg-primary text-on-primary font-body-sm text-body-sm font-medium rounded-lg hover:bg-primary-fixed-dim active:scale-[0.98] transition-all flex items-center justify-center gap-sm shadow-sm" type="submit">
              Iniciar Sessão
            </button>
            
            <!-- Loading State -->
            <button *ngIf="isLoading" disabled class="w-full h-[44px] bg-surface-variant text-on-surface-variant font-body-sm text-body-sm font-medium rounded-lg flex items-center justify-center gap-sm cursor-not-allowed opacity-70">
              <span class="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>
              A Iniciar...
            </button>

            <!-- Divider -->
            <div class="relative flex items-center py-sm">
              <div class="flex-grow border-t border-outline-variant/30"></div>
              <span class="flex-shrink-0 mx-sm font-label text-label text-on-surface-variant/70">ou continuar com</span>
              <div class="flex-grow border-t border-outline-variant/30"></div>
            </div>

            <!-- Google Button -->
            <button class="w-full h-[44px] bg-transparent border border-outline-variant text-on-surface font-body-sm text-body-sm rounded-lg hover:bg-surface-container-high active:bg-surface-container transition-colors flex items-center justify-center gap-sm" type="button">
              <svg class="w-5 h-5" fill="currentColor" viewbox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
              </svg>
              Continuar com Google
            </button>
          </form>

          <!-- Card Footer -->
          <div class="mt-lg text-center font-body-sm text-body-sm text-on-surface-variant">
            Não tem conta? <a class="text-primary hover:text-primary-fixed-dim font-medium transition-colors hover:underline underline-offset-4" href="#">Criar conta</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .bg-login-gradient {
      background: linear-gradient(180deg, #FAFAFA 0%, #F0F0FF 100%);
    }
    :host-context(.dark) .bg-login-gradient {
      background: linear-gradient(180deg, #09090B 0%, #0D0D1A 100%);
    }
  `]
})
export class LoginComponent {
  email = '';
  password = '';
  showPassword = false;
  isLoading = false;
  error = false;
  errorMessage = '';
  isDark = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(event: Event) {
    event.preventDefault();
    this.isLoading = true;
    this.error = false;

    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.isLoading = false;
        this.error = true;
        this.errorMessage = 'Password incorreta. Tente novamente.';
      }
    });
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    if (this.isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }
}
