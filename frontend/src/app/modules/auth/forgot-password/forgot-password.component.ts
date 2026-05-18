import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-forgot-password',
  template: `
    <div class="login-page">
      <div class="login-background">
        <div class="glow glow-1"></div>
        <div class="glow glow-2"></div>
      </div>

      <div class="login-card card">
        <div class="login-header">
          <div class="logo-box">
            <span class="material-symbols-outlined logo-icon">lock_reset</span>
          </div>
          <h1>Recuperar Senha</h1>
          <p class="text-muted">Enviaremos um link de recuperação para o seu email</p>
        </div>

        <form (ngSubmit)="onSubmit()" #forgotForm="ngForm" class="login-form">
          <div class="form-group">
            <label class="field">
              <span>Email</span>
              <div class="input-wrapper">
                <span class="material-symbols-outlined input-icon">mail</span>
                <input
                  type="email"
                  name="email"
                  [(ngModel)]="email"
                  required
                  email
                  placeholder="voce@email.com"
                />
              </div>
            </label>
          </div>

          <div class="actions">
            <button
              class="btn btn-primary btn-lg"
              type="submit"
              [disabled]="forgotForm.invalid || isSubmitting"
            >
              {{ isSubmitting ? 'Enviando...' : 'Enviar Link de Recuperação' }}
            </button>
            <button class="btn btn-secondary" type="button" (click)="goToLogin()">Voltar ao Login</button>
          </div>

          <p class="error-msg" *ngIf="errorMessage">
             <span class="material-symbols-outlined">error</span>
             {{ errorMessage }}
          </p>
          
          <p class="success-msg" *ngIf="successMessage">
             <span class="material-symbols-outlined">check_circle</span>
             {{ successMessage }}
          </p>
        </form>
      </div>
    </div>
  `,
  styles: [`
    /* Reusing some styles from login component or common styles */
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

    .error-msg, .success-msg {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.875rem;
      padding: 0.75rem;
      border-radius: var(--radius-md);
    }

    .error-msg {
      color: var(--negative);
      background-color: var(--negative-bg);
    }

    .success-msg {
      color: var(--positive);
      background-color: var(--positive-bg);
    }

    .error-msg .material-symbols-outlined, .success-msg .material-symbols-outlined {
      font-size: 18px;
    }
  `]
})
export class ForgotPasswordComponent {
  email = '';
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private notifications: NotificationService
  ) {}

  onSubmit() {
    if (this.isSubmitting) return;
    
    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.authService.forgotPassword(this.email).subscribe({
      next: (res) => {
        this.isSubmitting = false;
        this.successMessage = res.message || 'Se o seu email estiver no sistema, receberá um link em breve.';
        this.notifications.success('Pedido de recuperação enviado.');
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = 'Ocorreu um erro ao processar o seu pedido.';
        this.notifications.error(this.errorMessage);
      }
    });
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
