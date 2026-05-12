import { Component } from '@angular/core';

@Component({
  selector: 'app-layout',
  template: `
    <div class="layout-wrapper">
      <header class="header">
        <div class="container header-content">
          <div class="logo-container">
            <span class="material-symbols-outlined logo-icon">wallet</span>
            <h1 class="app-name">Ricks Wallet</h1>
          </div>
          
          <nav class="nav">
            <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
            <a routerLink="/portfolio" routerLinkActive="active">Portfólio</a>
            <a routerLink="/favorites" routerLinkActive="active">Favoritos</a>
            <a routerLink="/alerts" routerLinkActive="active">Alertas</a>
          </nav>

          <div class="actions">
            <app-language-selector></app-language-selector>
            <app-theme-toggle></app-theme-toggle>
            <div class="user-profile">
              <span class="material-symbols-outlined">account_circle</span>
            </div>
          </div>
        </div>
      </header>

      <main class="main-content">
        <div class="container">
          <router-outlet></router-outlet>
        </div>
      </main>

      <footer class="footer">
        <div class="container footer-content">
          <div class="footer-info">
            <p>&copy; 2026 <strong>Ricks Wallet</strong>. Todos os direitos reservados.</p>
            <p class="company-tag">Desenvolvido por <strong>Tavares Royale, Inc.</strong></p>
          </div>
          <div class="footer-links">
            <a href="#">Privacidade</a>
            <a href="#">Termos</a>
            <a href="#">Suporte</a>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .layout-wrapper {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }
    .header {
      background-color: var(--bg-card);
      border-bottom: 1px solid var(--border);
      height: 64px;
      display: flex;
      align-items: center;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 var(--space-md);
      width: 100%;
    }
    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .logo-container {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .logo-icon {
      color: var(--accent);
      font-size: 2rem;
    }
    .app-name {
      font-size: 1.25rem;
      font-weight: 700;
      margin: 0;
      background: linear-gradient(135deg, var(--accent), #818cf8);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .nav {
      display: flex;
      gap: var(--space-lg);
    }
    .nav a {
      color: var(--text-secondary);
      font-weight: 500;
      font-size: 0.875rem;
    }
    .nav a:hover, .nav a.active {
      color: var(--accent);
    }
    .actions {
      display: flex;
      align-items: center;
      gap: var(--space-md);
    }
    .main-content {
      flex: 1;
      padding: var(--space-xl) 0;
    }
    .footer {
      background-color: var(--bg-card);
      border-top: 1px solid var(--border);
      padding: var(--space-xl) 0;
      margin-top: var(--space-xxl);
    }
    .footer-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .footer-info p {
      margin: 0;
      font-size: 0.875rem;
      color: var(--text-secondary);
    }
    .company-tag {
      margin-top: 0.25rem !important;
      font-size: 0.75rem !important;
      color: var(--text-muted) !important;
    }
    .footer-links {
      display: flex;
      gap: var(--space-lg);
    }
    .footer-links a {
      font-size: 0.875rem;
      color: var(--text-muted);
    }
    .footer-links a:hover {
      color: var(--accent);
    }
    .user-profile {
      cursor: pointer;
      color: var(--text-secondary);
      transition: var(--transition-fast);
    }
    .user-profile:hover {
      color: var(--accent);
    }
  `]
})
export class LayoutComponent {}
