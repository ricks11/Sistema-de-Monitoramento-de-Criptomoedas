import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="dashboard-wrapper">
      <!-- Market Ticker -->
      <div class="ticker-belt">
        <div class="ticker-content">
          <span class="ticker-item">BTC <span class="font-mono text-primary">$67,420</span> <span class="positive">▲2.3%</span></span>
          <span class="ticker-item">ETH <span class="font-mono text-primary">$3,521</span> <span class="negative">▼0.8%</span></span>
          <span class="ticker-item">SOL <span class="font-mono text-primary">$145</span> <span class="positive">▲5.2%</span></span>
          <span class="ticker-item">BNB <span class="font-mono text-primary">$590</span> <span class="positive">▲1.1%</span></span>
          <span class="ticker-item">XRP <span class="font-mono text-primary">$0.58</span> <span class="negative">▼2.4%</span></span>
          <!-- Duplicate for animation loop -->
          <span class="ticker-item">BTC <span class="font-mono text-primary">$67,420</span> <span class="positive">▲2.3%</span></span>
          <span class="ticker-item">ETH <span class="font-mono text-primary">$3,521</span> <span class="negative">▼0.8%</span></span>
          <span class="ticker-item">SOL <span class="font-mono text-primary">$145</span> <span class="positive">▲5.2%</span></span>
        </div>
      </div>

      <header class="page-header">
        <div>
          <h2 class="page-title">Market Overview</h2>
          <p class="text-muted">Real-time crypto intelligence and portfolio tracking.</p>
        </div>
        <button class="btn btn-primary">
          <span class="material-symbols-outlined">add</span>
          Adicionar Ativo
        </button>
      </header>

      <div class="stats-grid">
        <app-stat-card label="Total Balance" [value]="totalBalance | currency">
          <app-price-badge badge [value]="totalChange24h"></app-price-badge>
        </app-stat-card>
        
        <app-stat-card label="Total Profit/Loss" [value]="totalProfit | currency">
          <app-price-badge badge [value]="profitPercentage"></app-price-badge>
        </app-stat-card>

        <app-stat-card label="Top Performer" [value]="topAsset?.name || '---'">
          <div badge class="asset-performer" *ngIf="topAsset">
             <app-coin-avatar [src]="topAsset.icon" [symbol]="topAsset.symbol" [size]="20"></app-coin-avatar>
             <span class="positive">+12.5%</span>
          </div>
        </app-stat-card>

        <app-stat-card label="Active Alerts" [value]="activeAlertsCount.toString()" [subtext]="alertsSubtext"></app-stat-card>
      </div>

      <div class="dashboard-grid">
        <!-- Main Assets Table -->
        <div class="card table-card">
          <div class="card-header">
            <h3>Top Assets</h3>
            <a routerLink="/portfolio" class="text-accent view-all">View All</a>
          </div>
          
          <div class="table-container">
            <table *ngIf="!isLoading && topAssets.length > 0">
              <thead>
                <tr>
                  <th>Moeda</th>
                  <th class="text-right">Preço</th>
                  <th class="text-right">24h Change</th>
                  <th class="text-right">Balance</th>
                  <th class="text-right">Total Value</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let asset of topAssets">
                  <td>
                    <div class="coin-cell">
                      <app-coin-avatar [src]="asset.icon" [symbol]="asset.symbol" [size]="32"></app-coin-avatar>
                      <div class="coin-meta">
                        <span class="coin-name">{{ asset.name }}</span>
                        <span class="coin-symbol text-muted">{{ asset.symbol }}</span>
                      </div>
                    </div>
                  </td>
                  <td class="text-right font-mono">{{ asset.price | currency }}</td>
                  <td class="text-right"><app-price-badge [value]="asset.change24h"></app-price-badge></td>
                  <td class="text-right font-mono">{{ asset.balance }} {{ asset.symbol }}</td>
                  <td class="text-right font-mono font-bold">{{ asset.totalValue | currency }}</td>
                </tr>
              </tbody>
            </table>

            <div *ngIf="isLoading" class="loading-state">
              <app-loading-skeleton height="48px" marginBottom="8px" *ngFor="let i of [1,2,3,4,5]"></app-loading-skeleton>
            </div>

            <app-empty-state *ngIf="!isLoading && topAssets.length === 0"
              title="Nenhum ativo encontrado"
              message="Comece a construir o seu portfólio agora."
              actionLabel="Adicionar Ativo">
            </app-empty-state>
          </div>
        </div>

        <!-- Sidebar Content -->
        <div class="dashboard-side">
          <div class="card alerts-card">
            <div class="card-header">
              <h3>Recent Alerts</h3>
            </div>
            <div class="alerts-list">
              <div class="alert-item" *ngFor="let alert of recentAlerts">
                <div class="alert-indicator" [class.high]="alert.type === 'high'">
                  <span class="material-symbols-outlined">
                    {{ alert.type === 'high' ? 'trending_up' : 'trending_down' }}
                  </span>
                </div>
                <div class="alert-body">
                  <span class="alert-title">{{ alert.title }}</span>
                  <span class="alert-time">{{ alert.time }}</span>
                </div>
              </div>
            </div>
            <button routerLink="/alerts" class="btn btn-secondary btn-full">See All Alerts</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-wrapper {
      display: flex;
      flex-direction: column;
      gap: var(--space-xl);
    }

    .ticker-belt {
      background-color: var(--bg-subtle);
      border-bottom: 1px solid var(--border-subtle);
      margin: calc(var(--space-xl) * -1) calc(var(--space-xl) * -1) 0;
      padding: 0.5rem 0;
      overflow: hidden;
      white-space: nowrap;
    }

    .ticker-content {
      display: inline-block;
      animation: ticker 30s linear infinite;
    }

    .ticker-item {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      margin-right: 2rem;
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--text-secondary);
    }

    @keyframes ticker {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }

    .page-title {
      font-size: 1.5rem;
      font-weight: 700;
      margin-bottom: 0.25rem;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: var(--space-lg);
    }

    .asset-performer {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.875rem;
      font-weight: 600;
    }

    .dashboard-grid {
      display: grid;
      grid-template-columns: 1fr 320px;
      gap: var(--space-xl);
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: var(--space-lg);
    }

    .card-header h3 {
      font-size: 1.125rem;
      font-weight: 600;
      margin: 0;
    }

    .view-all {
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .table-container {
      margin: 0 calc(var(--space-md) * -1);
    }

    .coin-cell {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .coin-meta {
      display: flex;
      flex-direction: column;
    }

    .coin-name {
      font-weight: 600;
      color: var(--text-primary);
    }

    .coin-symbol {
      font-size: 0.75rem;
      text-transform: uppercase;
    }

    .text-right {
      text-align: right;
    }

    .font-bold {
      font-weight: 700;
    }

    /* Alerts List */
    .alerts-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .alert-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.5rem;
      border-radius: var(--radius-md);
      transition: var(--transition-fast);
    }

    .alert-item:hover {
      background-color: var(--bg-subtle);
    }

    .alert-indicator {
      width: 32px;
      height: 32px;
      border-radius: var(--radius-full);
      background-color: var(--negative-bg);
      color: var(--negative);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .alert-indicator.high {
      background-color: var(--positive-bg);
      color: var(--positive);
    }

    .alert-indicator .material-symbols-outlined {
      font-size: 18px;
    }

    .alert-body {
      display: flex;
      flex-direction: column;
    }

    .alert-title {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--text-primary);
    }

    .alert-time {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    .btn-full {
      width: 100%;
    }

    .loading-state {
      padding: var(--space-md);
    }

    @media (max-width: 1024px) {
      .dashboard-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  topAssets: any[] = [];
  recentAlerts: any[] = [];
  isLoading = true;

  totalBalance = 0;
  totalChange24h = 0;
  totalProfit = 0;
  profitPercentage = 0;
  topAsset: any = null;
  activeAlertsCount = 0;
  alertsSubtext = 'Nenhum alerta ativo';

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.isLoading = true;
    
    // Em um cenário real, usaríamos forkJoin para carregar tudo
    this.apiService.getPortfolio().subscribe({
      next: (data) => {
        // Mocking data if API returns empty for now
        this.topAssets = data.length > 0 ? data : [
          { name: 'Bitcoin', symbol: 'BTC', price: 65230.50, change24h: 2.45, balance: '0.45', totalValue: 29353.72, icon: 'https://assets.coingecko.com/coins/images/1/small/bitcoin.png' },
          { name: 'Ethereum', symbol: 'ETH', price: 3450.20, change24h: -1.2, balance: '3.2', totalValue: 11040.64, icon: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png' },
          { name: 'Solana', symbol: 'SOL', price: 145.80, change24h: 5.8, balance: '15.0', totalValue: 2187.00, icon: 'https://assets.coingecko.com/coins/images/4128/small/solana.png' }
        ];
        this.calculateStats();
        this.isLoading = false;
      },
      error: () => {
        // Fallback to mock data on error
        this.topAssets = [
          { name: 'Bitcoin', symbol: 'BTC', price: 65230.50, change24h: 2.45, balance: '0.45', totalValue: 29353.72, icon: 'https://assets.coingecko.com/coins/images/1/small/bitcoin.png' },
          { name: 'Ethereum', symbol: 'ETH', price: 3450.20, change24h: -1.2, balance: '3.2', totalValue: 11040.64, icon: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png' },
          { name: 'Solana', symbol: 'SOL', price: 145.80, change24h: 5.8, balance: '15.0', totalValue: 2187.00, icon: 'https://assets.coingecko.com/coins/images/4128/small/solana.png' }
        ];
        this.calculateStats();
        this.isLoading = false;
      }
    });

    this.apiService.getAlerts().subscribe({
      next: (data) => {
        this.recentAlerts = data.length > 0 ? data.slice(0, 3) : [
          { title: 'BTC atingiu $65,000', type: 'high', time: 'Há 10 minutos' },
          { title: 'ETH caiu abaixo de $3,500', type: 'low', time: 'Há 45 minutos' },
          { title: 'SOL subiu 5% em 1h', type: 'high', time: 'Há 2 horas' }
        ];
        this.activeAlertsCount = data.length || 3;
        this.alertsSubtext = `${this.activeAlertsCount} alertas configurados`;
      },
      error: () => {
        this.recentAlerts = [
          { title: 'BTC atingiu $65,000', type: 'high', time: 'Há 10 minutos' },
          { title: 'ETH caiu abaixo de $3,500', type: 'low', time: 'Há 45 minutos' },
          { title: 'SOL subiu 5% em 1h', type: 'high', time: 'Há 2 horas' }
        ];
        this.activeAlertsCount = 3;
        this.alertsSubtext = '3 alertas ativos (Simulado)';
      }
    });
  }

  calculateStats() {
    this.totalBalance = this.topAssets.reduce((acc, curr) => acc + curr.totalValue, 0);
    this.totalChange24h = 2.5; // Simulado
    this.totalProfit = this.totalBalance * 0.15; // Simulado
    this.profitPercentage = 15.8; // Simulado
    this.topAsset = this.topAssets.reduce((prev, current) => (prev.change24h > current.change24h) ? prev : current);
  }
}
