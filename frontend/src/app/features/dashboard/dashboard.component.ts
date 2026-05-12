import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="dashboard-container">
      <app-section-header 
        [title]="'DASHBOARD.TITLE' | translate | async" 
        [subtitle]="'DASHBOARD.SUBTITLE' | translate | async">
        <button cta class="btn btn-primary">
          <span class="material-symbols-outlined" style="margin-right: 8px;">add</span>
          Adicionar Ativo
        </button>
      </app-section-header>

      <div class="stats-grid">
        <app-stat-card label="Saldo Total" [value]="totalBalance | currency">
          <app-price-badge badge [value]="totalChange24h"></app-price-badge>
        </app-stat-card>
        
        <app-stat-card label="Lucro/Prejuízo Total" [value]="totalProfit | currency">
          <app-price-badge badge [value]="profitPercentage"></app-price-badge>
        </app-stat-card>

        <app-stat-card label="Ativo Mais Valorizado" [value]="topAsset?.name || '---'">
          <app-coin-avatar *ngIf="topAsset" badge [src]="topAsset.icon" [symbol]="topAsset.symbol" [size]="24"></app-coin-avatar>
        </app-stat-card>

        <app-stat-card label="Alertas Ativos" [value]="activeAlertsCount.toString()" [subtext]="alertsSubtext"></app-stat-card>
      </div>

      <div class="main-grid">
        <div class="card assets-table-card">
          <div class="card-header">
            <h3>Principais Ativos</h3>
            <a routerLink="/portfolio" class="text-accent">Ver todos</a>
          </div>
          
          <div *ngIf="isLoading" style="padding: 2rem; display: flex; flex-direction: column; gap: 1rem;">
            <app-loading-skeleton height="40px"></app-loading-skeleton>
            <app-loading-skeleton height="40px"></app-loading-skeleton>
            <app-loading-skeleton height="40px"></app-loading-skeleton>
          </div>

          <table class="assets-table" *ngIf="!isLoading && topAssets.length > 0">
            <thead>
              <tr>
                <th>Moeda</th>
                <th>Preço</th>
                <th>24h %</th>
                <th>Saldo</th>
                <th>Valor</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let asset of topAssets">
                <td>
                  <div class="coin-info">
                    <app-coin-avatar [src]="asset.icon" [symbol]="asset.symbol" [size]="40"></app-coin-avatar>
                    <div>
                      <div class="coin-name">{{ asset.name }}</div>
                      <div class="coin-symbol text-muted">{{ asset.symbol }}</div>
                    </div>
                  </div>
                </td>
                <td>{{ asset.price | currency }}</td>
                <td><app-price-badge [value]="asset.change24h"></app-price-badge></td>
                <td>{{ asset.balance }} {{ asset.symbol }}</td>
                <td>{{ asset.totalValue | currency }}</td>
              </tr>
            </tbody>
          </table>

          <app-empty-state *ngIf="!isLoading && topAssets.length === 0"
            title="Nenhum ativo encontrado"
            message="Comece a construir o seu portfólio agora."
            actionLabel="Adicionar Ativo">
          </app-empty-state>
        </div>

        <div class="side-content">
          <div class="card alerts-preview-card">
            <div class="card-header">
              <h3>Últimos Alertas</h3>
            </div>
            <div class="alerts-list">
              <div class="alert-item" *ngFor="let alert of recentAlerts">
                <div class="alert-icon" [class.high]="alert.type === 'high'">
                  <span class="material-symbols-outlined">
                    {{ alert.type === 'high' ? 'trending_up' : 'trending_down' }}
                  </span>
                </div>
                <div class="alert-details">
                  <div class="alert-title">{{ alert.title }}</div>
                  <div class="alert-time text-muted">{{ alert.time }}</div>
                </div>
              </div>
            </div>
            <button routerLink="/alerts" class="btn btn-secondary w-full" style="margin-top: 1rem; width: 100%;">Ver Todos Alertas</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      display: flex;
      flex-direction: column;
      gap: var(--space-xl);
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: var(--space-md);
    }
    .main-grid {
      display: grid;
      grid-template-columns: 1fr 320px;
      gap: var(--space-lg);
    }
    @media (max-width: 1024px) {
      .main-grid {
        grid-template-columns: 1fr;
      }
    }
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: var(--space-lg);
    }
    .card-header h3 {
      font-size: 1.125rem;
      margin: 0;
    }
    .assets-table {
      width: 100%;
      border-collapse: collapse;
    }
    .assets-table th {
      text-align: left;
      padding: var(--space-sm) var(--space-md);
      color: var(--text-muted);
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      border-bottom: 1px solid var(--border);
    }
    .assets-table td {
      padding: var(--space-md);
      border-bottom: 1px solid var(--border);
      vertical-align: middle;
    }
    .coin-info {
      display: flex;
      align-items: center;
      gap: var(--space-md);
    }
    .coin-name {
      font-weight: 600;
      font-size: 0.875rem;
    }
    .coin-symbol {
      font-size: 0.75rem;
    }
    .alerts-list {
      display: flex;
      flex-direction: column;
      gap: var(--space-md);
    }
    .alert-item {
      display: flex;
      align-items: center;
      gap: var(--space-md);
      padding: var(--space-sm);
      border-radius: var(--radius-md);
      transition: var(--transition-fast);
    }
    .alert-item:hover {
      background-color: var(--bg-subtle);
    }
    .alert-icon {
      width: 40px;
      height: 40px;
      border-radius: var(--radius-full);
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: rgba(239, 68, 68, 0.1);
      color: var(--negative);
    }
    .alert-icon.high {
      background-color: rgba(16, 185, 129, 0.1);
      color: var(--positive);
    }
    .alert-title {
      font-size: 0.875rem;
      font-weight: 500;
    }
    .alert-time {
      font-size: 0.75rem;
    }
    .w-full {
      width: 100%;
    }
    .btn-secondary {
      background-color: var(--bg-subtle);
      color: var(--text-primary);
      border: 1px solid var(--border);
    }
    .btn-secondary:hover {
      background-color: var(--border);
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
