import { Component } from '@angular/core';

@Component({
  selector: 'app-layout',
  template: `
    <div class="layout-container">
      <!-- Sidebar -->
      <aside class="sidebar">
        <div class="sidebar-header">
          <div class="logo-box">
            <span class="material-symbols-outlined logo-icon">monitoring</span>
          </div>
          <div class="brand">
            <h1 class="app-name">CryptoMonitor</h1>
            <span class="brand-tag">Fintech Intelligence</span>
          </div>
        </div>

        <nav class="sidebar-nav">
          <a routerLink="/dashboard" routerLinkActive="active" class="nav-item">
            <span class="material-symbols-outlined">dashboard</span>
            <span>Dashboard</span>
          </a>
          <a routerLink="/portfolio" routerLinkActive="active" class="nav-item">
            <span class="material-symbols-outlined">account_balance_wallet</span>
            <span>Portfólio</span>
          </a>
          <a routerLink="/favorites" routerLinkActive="active" class="nav-item">
            <span class="material-symbols-outlined">star</span>
            <span>Favoritos</span>
          </a>
          <a routerLink="/alerts" routerLinkActive="active" class="nav-item">
            <span class="material-symbols-outlined">notifications</span>
            <span>Alertas</span>
          </a>
        </nav>

        <div class="sidebar-footer">
          <button class="upgrade-btn">
            <span class="material-symbols-outlined">bolt</span>
            Upgrade Plan
          </button>
          
          <div class="user-profile">
            <div class="avatar">
              <span class="material-symbols-outlined">account_circle</span>
            </div>
            <div class="user-info">
              <span class="user-name">User Profile</span>
              <span class="user-email">user&#64;cryptomonitor.com</span>
            </div>
          </div>
        </div>
      </aside>

      <!-- Main Content Area -->
      <div class="main-wrapper">
        <header class="top-bar">
          <div class="search-container">
            <span class="material-symbols-outlined search-icon">search</span>
            <input type="text" placeholder="Search markets, coins, or wallets..." class="search-input">
          </div>
          
          <div class="top-bar-actions">
            <app-language-selector></app-language-selector>
            <app-theme-toggle></app-theme-toggle>
            <button class="btn btn-primary btn-sm">Connect Wallet</button>
          </div>
        </header>

        <main class="content-area">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
    <app-toast-container></app-toast-container>
  `,
  styles: [`
    .layout-container {
      display: flex;
      min-height: 100vh;
      background-color: var(--bg-primary);
    }

    /* Sidebar Styling */
    .sidebar {
      width: var(--sidebar-width);
      background-color: var(--bg-sidebar);
      border-right: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      position: fixed;
      height: 100vh;
      z-index: 50;
    }

    .sidebar-header {
      padding: var(--space-lg);
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: var(--space-xl);
    }

    .logo-box {
      width: 40px;
      height: 40px;
      background-color: var(--accent-subtle);
      border-radius: var(--radius-md);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .logo-icon {
      color: var(--accent);
      font-size: 24px;
    }

    .app-name {
      font-size: 1.125rem;
      font-weight: 700;
      color: var(--text-primary);
      margin: 0;
    }

    .brand-tag {
      font-size: 0.625rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-muted);
    }

    .sidebar-nav {
      flex: 1;
      padding: 0 var(--space-md);
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem var(--space-md);
      color: var(--text-secondary);
      border-radius: var(--radius-md);
      font-size: 0.875rem;
      font-weight: 500;
      transition: var(--transition-fast);
      border-left: 2px solid transparent;
    }

    .nav-item:hover {
      background-color: var(--bg-subtle);
      color: var(--text-primary);
    }

    .nav-item.active {
      background-color: var(--bg-accent-subtle);
      color: var(--accent);
      border-left-color: var(--accent);
    }

    .sidebar-footer {
      padding: var(--space-lg);
      border-top: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      gap: var(--space-lg);
    }

    .upgrade-btn {
      width: 100%;
      background-color: var(--bg-subtle);
      border: 1px solid var(--border);
      color: var(--accent);
      padding: 0.5rem;
      border-radius: var(--radius-md);
      font-size: 0.875rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      cursor: pointer;
      transition: var(--transition-fast);
    }

    .upgrade-btn:hover {
      background-color: var(--bg-card);
      border-color: var(--accent);
    }

    .user-profile {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.5rem;
      border-radius: var(--radius-md);
      cursor: pointer;
    }

    .user-profile:hover {
      background-color: var(--bg-subtle);
    }

    .avatar {
      color: var(--text-muted);
    }

    .user-info {
      display: flex;
      flex-direction: column;
    }

    .user-name {
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--text-primary);
    }

    .user-email {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    /* Main Content Wrapper */
    .main-wrapper {
      flex: 1;
      margin-left: var(--sidebar-width);
      display: flex;
      flex-direction: column;
    }

    .top-bar {
      height: var(--header-height);
      background-color: var(--bg-primary);
      border-bottom: 1px solid var(--border-subtle);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 var(--space-xl);
      position: sticky;
      top: 0;
      z-index: 40;
    }

    .search-container {
      position: relative;
      width: 100%;
      max-width: 400px;
    }

    .search-icon {
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
      font-size: 20px;
    }

    .search-input {
      width: 100%;
      background-color: var(--bg-subtle);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      padding: 0.625rem 0.75rem 0.625rem 2.5rem;
      color: var(--text-primary);
      font-size: 0.875rem;
      outline: none;
      transition: var(--transition-fast);
    }

    .search-input:focus {
      border-color: var(--accent);
      background-color: var(--bg-card);
    }

    .top-bar-actions {
      display: flex;
      align-items: center;
      gap: var(--space-md);
    }

    .content-area {
      padding: var(--space-xl);
      max-width: 1600px;
      width: 100%;
      margin: 0 auto;
    }

    .btn-sm {
      padding: 0.5rem 1rem;
      font-size: 0.75rem;
    }
  `]
})
export class LayoutComponent {}
