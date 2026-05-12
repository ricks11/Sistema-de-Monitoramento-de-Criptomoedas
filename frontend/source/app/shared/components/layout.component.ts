import { Component, OnInit } from '@angular/core';
import { ThemeService } from '../../core/services/theme.service';
import { AuthService } from '../../core/auth/auth.service';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-layout',
  template: `
    <div class="flex min-h-screen">
      <!-- SideNavBar -->
      <aside class="w-nav_width h-screen fixed left-0 top-0 border-r border-outline-variant bg-surface text-primary font-label text-label z-50">
        <div class="flex flex-col h-full py-lg px-md">
          <!-- Header -->
          <div class="mb-xl flex items-center gap-3 px-2">
            <div class="w-8 h-8 rounded bg-primary-container flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-on-primary-container text-[20px]">monitoring</span>
            </div>
            <div>
              <h1 class="font-h3 text-h3 font-bold text-on-surface">CryptoMonitor</h1>
              <p class="text-[10px] text-on-surface-variant uppercase tracking-wider">Fintech Intelligence</p>
            </div>
          </div>
          <!-- Navigation -->
          <nav class="flex-1 space-y-1">
            <a routerLink="/dashboard" routerLinkActive="bg-surface-container-high text-on-surface border-primary" [routerLinkActiveOptions]="{exact: true}" 
               class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors duration-200 cursor-pointer active:scale-95 border-l-2 border-transparent rounded-lg ml-2">
              <span class="material-symbols-outlined">dashboard</span>
              <span>Dashboard</span>
            </a>
            <a routerLink="/portfolio" routerLinkActive="bg-surface-container-high text-on-surface border-primary" 
               class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors duration-200 cursor-pointer active:scale-95 border-l-2 border-transparent rounded-lg ml-2">
              <span class="material-symbols-outlined">account_balance_wallet</span>
              <span>Portfolio</span>
            </a>
            <a routerLink="/favorites" routerLinkActive="bg-surface-container-high text-on-surface border-primary" 
               class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors duration-200 cursor-pointer active:scale-95 border-l-2 border-transparent rounded-lg ml-2">
              <span class="material-symbols-outlined">star</span>
              <span>Favorites</span>
            </a>
            <a routerLink="/alerts" routerLinkActive="bg-surface-container-high text-on-surface border-primary" 
               class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors duration-200 cursor-pointer active:scale-95 border-l-2 border-transparent rounded-lg ml-2">
              <span class="material-symbols-outlined">notifications</span>
              <span>Alerts</span>
            </a>
            <a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors duration-200 cursor-pointer active:scale-95 ml-2 border-l-2 border-transparent" href="#">
              <span class="material-symbols-outlined">settings</span>
              <span>Settings</span>
            </a>
            <button (click)="exportData()" class="w-full flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors duration-200 cursor-pointer active:scale-95 ml-2 border-l-2 border-transparent">
              <span class="material-symbols-outlined">download</span>
              <span>Export</span>
            </button>
          </nav>
          <!-- CTA -->
          <div class="mt-auto mb-lg">
            <button class="w-full bg-surface-container-high text-primary hover:bg-surface-container-highest transition-colors py-2 rounded-lg border border-outline-variant font-medium flex items-center justify-center gap-2">
              <span class="material-symbols-outlined text-[16px]">bolt</span>
              Upgrade Plan
            </button>
          </div>
          <!-- Footer -->
          <div class="border-t border-outline-variant pt-4 mt-2">
            <div class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors duration-200 cursor-pointer active:scale-95 rounded-lg">
              <span class="material-symbols-outlined">account_circle</span>
              <div class="flex flex-col">
                <span class="text-on-surface">{{ (user$ | async)?.name || 'User Profile' }}</span>
                <span class="text-[10px] text-on-surface-variant">{{ (user$ | async)?.email || 'user@cryptomonitor.com' }}</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <!-- Main Content Area -->
      <div class="ml-nav_width w-full min-h-screen flex flex-col relative">
        <!-- TopAppBar -->
        <header class="fixed top-0 left-nav_width right-0 h-16 border-b border-outline-variant bg-surface text-primary font-body-sm text-body-sm z-40 flex items-center justify-between px-lg transition-all duration-150">
          <!-- Search Bar -->
          <div class="flex-1 max-w-md relative">
            <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">search</span>
            <input class="w-full bg-surface-container-low border border-outline-variant rounded-lg pl-10 pr-4 py-2 text-on-surface focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none transition-all text-body-sm placeholder:text-on-surface-variant/50" placeholder="Search markets, coins, or wallets..." type="text"/>
          </div>
          <!-- Right Actions -->
          <div class="flex items-center gap-4">
            <div class="flex items-center gap-2 border-r border-outline-variant pr-4">
              <button class="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors">
                <span class="material-symbols-outlined text-[20px]">help_outline</span>
              </button>
              <button (click)="toggleTheme()" class="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors">
                <span class="material-symbols-outlined text-[20px]">{{ isDark ? 'light_mode' : 'dark_mode' }}</span>
              </button>
            </div>
            <button class="bg-primary text-on-primary hover:bg-primary/90 px-4 py-2 rounded-lg font-medium transition-colors border border-transparent">
              Connect Wallet
            </button>
            <button (click)="logout()" class="text-on-surface-variant hover:text-error transition-colors">
              <span class="material-symbols-outlined">logout</span>
            </button>
          </div>
        </header>

        <!-- Scrollable Content -->
        <main class="mt-16 flex-1 flex flex-col">
          <!-- Horizontal Ticker -->
          <div class="ticker-wrap bg-surface-container-lowest border-b border-outline-variant overflow-hidden w-full h-10 flex items-center shrink-0">
            <div class="ticker text-data-table text-on-surface-variant">
              <span class="ticker-item">BTC <span class="text-on-surface font-semibold ml-1">$67,420</span> <span class="text-secondary ml-1">▲2.3%</span></span>
              <span class="ticker-item">ETH <span class="text-on-surface font-semibold ml-1">$3,521</span> <span class="text-error ml-1">▼0.8%</span></span>
              <span class="ticker-item">SOL <span class="text-on-surface font-semibold ml-1">$145</span> <span class="text-secondary ml-1">▲5.2%</span></span>
              <span class="ticker-item">BNB <span class="text-on-surface font-semibold ml-1">$590</span> <span class="text-secondary ml-1">▲1.1%</span></span>
            </div>
          </div>
          <!-- Page Content -->
          <div class="p-lg max-w-[1440px] w-full mx-auto space-y-lg flex-1">
            <router-outlet></router-outlet>
          </div>
        </main>
      </div>
    </div>
  `
})
export class LayoutComponent implements OnInit {
  isDark = false;
  user$ = this.authService.currentUser$;

  constructor(
    private themeService: ThemeService,
    private authService: AuthService,
    private apiService: ApiService
  ) {}

  ngOnInit() {
    this.themeService.isDarkMode$.subscribe(dark => {
      this.isDark = dark;
      if (dark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    });
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  logout() {
    this.authService.logout();
    window.location.reload();
  }

  exportData() {
    this.apiService.exportPortfolio().subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'portfolio.csv';
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: () => {
        alert('Erro ao exportar dados. Verifique a ligação ao backend.');
      }
    });
  }
}
