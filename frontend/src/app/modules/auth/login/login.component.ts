import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-login',
  template: `
    <div class="login-page">
      <div class="login-card card">
        <div class="login-header">
          <span class="material-symbols-outlined logo-icon">wallet</span>
          <h1>Ricks Wallet</h1>
          <p class="text-muted">Entre com suas credenciais</p>
        </div>

        <form (ngSubmit)="onSubmit()" #loginForm="ngForm">
          <label class="field">
            <span>Email</span>
            <input
              type="email"
              name="email"
              [(ngModel)]="credentials.email"
              required
              autocomplete="email"
              placeholder="voce@email.com"
            />
          </label>

          <label class="field">
            <span>Senha</span>
            <input
              type="password"
              name="password"
              [(ngModel)]="credentials.password"
              required
              autocomplete="current-password"
              placeholder="Sua senha"
            />
          </label>

          <div class="actions">
            <button
              class="btn btn-primary"
              type="submit"
              [disabled]="loginForm.invalid || isSubmitting"
            >
              {{ isSubmitting ? 'Entrando...' : 'Entrar' }}
            </button>
            <button class="btn ghost" type="button" (click)="goHome()">Ver dashboard</button>
          </div>

          <p class="error" *ngIf="errorMessage">{{ errorMessage }}</p>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--space-xl);
      background: radial-gradient(circle at top, rgba(99, 102, 241, 0.12), transparent 45%);
    }
    .login-card {
      width: min(420px, 100%);
      display: flex;
      flex-direction: column;
      gap: var(--space-lg);
      padding: var(--space-xl);
    }
    .login-header {
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
    }
    .login-header h1 {
      font-size: 1.5rem;
    }
    .logo-icon {
      color: var(--accent);
      font-size: 2.5rem;
      margin: 0 auto;
    }
    form {
      display: flex;
      flex-direction: column;
      gap: var(--space-md);
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
      font-size: 0.875rem;
      color: var(--text-secondary);
    }
    .field input {
      padding: 0.625rem 0.75rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--border);
      background: var(--bg-subtle);
      color: var(--text-primary);
      font-size: 0.95rem;
    }
    .field input:focus {
      outline: 2px solid rgba(99, 102, 241, 0.3);
      border-color: var(--accent);
    }
    .actions {
      display: flex;
      gap: var(--space-sm);
      flex-wrap: wrap;
    }
    .ghost {
      background: transparent;
      border: 1px solid var(--border);
      color: var(--text-secondary);
    }
    .ghost:hover {
      color: var(--accent);
      border-color: var(--accent);
    }
    .error {
      color: var(--negative);
      font-size: 0.85rem;
    }
  `]
})
export class LoginComponent {
  credentials = { email: '', password: '' };
  isSubmitting = false;
  errorMessage = '';
  private returnUrl = '/dashboard';

  constructor(
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router,
    private notifications: NotificationService
  ) {
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
    if (returnUrl) {
      this.returnUrl = returnUrl;
    }
  }

  onSubmit() {
    if (this.isSubmitting) {
      return;
    }

    if (!this.credentials.email || !this.credentials.password) {
      this.notifications.warning('Preencha email e senha para continuar.');
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    this.authService.login(this.credentials).subscribe({
      next: () => {
        this.notifications.success('Login realizado com sucesso.');
        this.isSubmitting = false;
        this.router.navigateByUrl(this.returnUrl);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = typeof err === 'string' ? err : 'Falha ao autenticar.';
        this.notifications.error(this.errorMessage);
      }
    });
  }

  goHome() {
    this.router.navigateByUrl('/dashboard');
  }
}
