import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-reset-password',
  template: `
    <div class="login-page">
      <div class="login-background">
        <div class="glow glow-1"></div>
        <div class="glow glow-2"></div>
      </div>

      <div class="login-card card">
        <div class="login-header">
          <div class="logo-box">
            <span class="material-symbols-outlined logo-icon">lock_open</span>
          </div>
          <h1>Nova Senha</h1>
          <p class="text-muted">Escolha uma senha forte para a sua conta</p>
        </div>

        <form (ngSubmit)="onSubmit()" #resetForm="ngForm" class="login-form">
          <div class="form-group">
            <label class="field">
              <span>Nova Senha</span>
              <div class="input-wrapper">
                <span class="material-symbols-outlined input-icon">lock</span>
                <input
                  type="password"
                  name="password"
                  [(ngModel)]="password"
                  required
                  minlength="6"
                  placeholder="••••••••"
                />
              </div>
            </label>
          </div>

          <div class="form-group">
            <label class="field">
              <span>Confirmar Senha</span>
              <div class="input-wrapper">
                <span class="material-symbols-outlined input-icon">lock</span>
                <input
                  type="password"
                  name="confirmPassword"
                  [(ngModel)]="confirmPassword"
                  required
                  placeholder="••••••••"
                />
              </div>
            </label>
          </div>

          <div class="actions">
            <button
              class="btn btn-primary btn-lg"
              type="submit"
              [disabled]="resetForm.invalid || isSubmitting || password !== confirmPassword"
            >
              {{ isSubmitting ? 'Redefinindo...' : 'Redefinir Senha' }}
            </button>
            <button class="btn btn-secondary" type="button" (click)="goToLogin()">Cancelar</button>
          </div>

          <p class="error-msg" *ngIf="errorMessage">
             <span class="material-symbols-outlined">error</span>
             {{ errorMessage }}
          </p>
          
          <p class="error-msg" *ngIf="password && confirmPassword && password !== confirmPassword">
             <span class="material-symbols-outlined">error</span>
             As senhas não coincidem.
          </p>
        </form>
      </div>
    </div>
  `,
  styles: [`
    /* Reusing styles */
    .login-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--space-xl);
      background-color: var(--bg-primary);
      position: relative;
      overflow: hidden;
    }

    .login-background {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 0;
    }

    .glow {
      position: absolute;
      width: 40vw;
      height: 40vw;
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.15;
    }

    .glow-1 {
      top: -10%;
      right: -5%;
      background-color: var(--accent);
    }

    .glow-2 {
      bottom: -10%;
      left: -5%;
      background-color: var(--info);
    }

    .login-card {
      width: min(440px, 100%);
      display: flex;
      flex-direction: column;
      gap: var(--space-xl);
      padding: var(--space-xxl);
      z-index: 10;
      backdrop-filter: blur(10px);
      background-color: rgba(30, 31, 38, 0.8);
    }

    .login-header {
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
    }

    .logo-box {
      width: 48px;
      height: 48px;
      background-color: var(--bg-accent-subtle);
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 0.5rem;
    }

    .logo-icon {
      color: var(--accent);
      font-size: 32px;
    }

    .login-header h1 {
      font-size: 1.75rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      margin: 0;
    }

    .login-form {
      display: flex;
      flex-direction: column;
      gap: var(--space-lg);
    }

    .field {
      display: flex;
      flex-direction: column;
      gap: 0.375rem;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-muted);
    }

    .input-wrapper {
      position: relative;
    }

    .input-icon {
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 18px;
      color: var(--text-muted);
    }

    .field input {
      width: 100%;
      padding: 0.75rem 0.75rem 0.75rem 2.5rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--border-subtle);
      background: var(--bg-subtle);
      color: var(--text-primary);
      font-size: 0.95rem;
      transition: all var(--transition-fast);
    }

    .field input:focus {
      outline: none;
      border-color: var(--accent);
      background: var(--bg-card);
      box-shadow: 0 0 0 4px var(--bg-accent-subtle);
    }

    .actions {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .btn-lg {
      padding: 0.875rem;
      font-size: 1rem;
    }

    .error-msg {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--negative);
      font-size: 0.875rem;
      background-color: var(--negative-bg);
      padding: 0.75rem;
      border-radius: var(--radius-md);
    }

    .error-msg .material-symbols-outlined {
      font-size: 18px;
    }
  `]
})
export class ResetPasswordComponent implements OnInit {
  password = '';
  confirmPassword = '';
  token = '';
  isSubmitting = false;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router,
    private notifications: NotificationService
  ) {}

  ngOnInit() {
    this.token = this.route.snapshot.queryParamMap.get('token') || '';
    if (!this.token) {
      this.errorMessage = 'Token de recuperação ausente ou inválido.';
      this.notifications.error('Token inválido.');
    }
  }

  onSubmit() {
    if (this.isSubmitting || !this.token) return;
    
    this.isSubmitting = true;
    this.errorMessage = '';

    this.authService.resetPassword({ token: this.token, password: this.password }).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.notifications.success('Senha redefinida com sucesso.');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = 'Falha ao redefinir senha. O link pode ter expirado.';
        this.notifications.error(this.errorMessage);
      }
    });
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
