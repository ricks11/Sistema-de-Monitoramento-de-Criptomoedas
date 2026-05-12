import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-portfolio',
  template: `
    <div class="portfolio-wrapper">
      <header class="page-header">
        <div>
          <h2 class="page-title">Meu Portfólio</h2>
          <p class="text-muted">Gerencie as suas posições e acompanhe os seus lucros em tempo real.</p>
        </div>
        <button class="btn btn-primary" (click)="addAsset()">
          <span class="material-symbols-outlined">add</span>
          Adicionar Ativo
        </button>
      </header>

      <div *ngIf="isLoading" class="loading-grid">
        <app-loading-skeleton height="120px" *ngFor="let i of [1,2,3,4]"></app-loading-skeleton>
      </div>

      <div *ngIf="!isLoading && portfolioItems.length > 0" class="portfolio-grid">
        <div class="card portfolio-item" *ngFor="let item of portfolioItems">
          <div class="item-header">
            <div class="coin-info">
              <app-coin-avatar [symbol]="item.symbol" [size]="44"></app-coin-avatar>
              <div class="coin-meta">
                <h3 class="coin-symbol">{{ item.symbol }}</h3>
                <p class="amount text-muted">{{ item.amount }} {{ item.symbol }}</p>
              </div>
            </div>
            <div class="item-stats">
               <app-price-badge [value]="((item.currentPrice - item.buy_price) / item.buy_price) * 100"></app-price-badge>
            </div>
          </div>
          
          <div class="item-footer">
            <div class="stat-box">
              <span class="stat-label">Valor Atual</span>
              <span class="stat-value font-mono">{{ (item.amount * item.currentPrice) | currency }}</span>
            </div>
            <div class="stat-box">
              <span class="stat-label">Preço Médio</span>
              <span class="stat-value font-mono text-muted">{{ item.buy_price | currency }}</span>
            </div>
          </div>
        </div>
      </div>

      <app-empty-state 
        *ngIf="!isLoading && portfolioItems.length === 0"
        icon="account_balance_wallet" 
        title="Portfólio vazio" 
        message="Ainda não adicionou ativos ao seu portfólio. Comece agora para acompanhar os seus ganhos."
        actionLabel="Adicionar Primeiro Ativo"
        (action)="addAsset()">
      </app-empty-state>
    </div>
  `,
  styles: [`
    .portfolio-wrapper {
      display: flex;
      flex-direction: column;
      gap: var(--space-xl);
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

    .portfolio-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
      gap: var(--space-lg);
    }

    .loading-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
      gap: var(--space-lg);
    }

    .portfolio-item {
      padding: var(--space-lg);
      display: flex;
      flex-direction: column;
      gap: var(--space-xl);
    }

    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }

    .coin-info {
      display: flex;
      align-items: center;
      gap: var(--space-md);
    }

    .coin-symbol {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--text-primary);
    }

    .amount {
      font-size: 0.875rem;
      margin: 0;
    }

    .item-footer {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-md);
      padding-top: var(--space-md);
      border-top: 1px solid var(--border-subtle);
    }

    .stat-box {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .stat-label {
      font-size: 0.625rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-muted);
      font-weight: 600;
    }

    .stat-value {
      font-size: 1rem;
      font-weight: 600;
      color: var(--text-primary);
    }
  `]
})
export class PortfolioComponent implements OnInit {
  portfolioItems: any[] = [];
  isLoading = true;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadPortfolio();
  }

  loadPortfolio() {
    this.isLoading = true;
    this.apiService.getPortfolio().subscribe({
      next: (data) => {
        // Fallback mock data
        this.portfolioItems = data.length > 0 ? data : [
          { symbol: 'BTC', amount: 0.5, buy_price: 50000, currentPrice: 65000 },
          { symbol: 'ETH', amount: 4.2, buy_price: 2800, currentPrice: 3400 }
        ];
        this.isLoading = false;
      },
      error: () => {
        this.portfolioItems = [
          { symbol: 'BTC', amount: 0.5, buy_price: 50000, currentPrice: 65000 },
          { symbol: 'ETH', amount: 4.2, buy_price: 2800, currentPrice: 3400 }
        ];
        this.isLoading = false;
      }
    });
  }

  addAsset() {
    console.log('Abrir modal de adição de ativo');
  }
}
