import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-portfolio',
  template: `
    <div class="portfolio-container">
      <app-section-header title="Meu Portfólio" subtitle="Gerencie as suas posições e acompanhe os seus lucros.">
        <button cta class="btn btn-primary" (click)="addAsset()">Adicionar Ativo</button>
      </app-section-header>

      <div *ngIf="isLoading" style="padding: 2rem;">
        <app-loading-skeleton height="100px" marginBottom="1rem"></app-loading-skeleton>
        <app-loading-skeleton height="100px" marginBottom="1rem"></app-loading-skeleton>
      </div>

      <div *ngIf="!isLoading && portfolioItems.length > 0" class="portfolio-grid">
        <div class="card portfolio-item" *ngFor="let item of portfolioItems">
          <div class="item-header">
            <div class="coin-info">
              <app-coin-avatar [symbol]="item.symbol" [size]="40"></app-coin-avatar>
              <div>
                <h3 class="coin-name">{{ item.symbol }}</h3>
                <p class="text-muted">{{ item.amount }} {{ item.symbol }}</p>
              </div>
            </div>
            <div class="item-value">
              <p class="value">{{ (item.amount * item.currentPrice) | currency }}</p>
              <app-price-badge [value]="((item.currentPrice - item.buy_price) / item.buy_price) * 100"></app-price-badge>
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
    .portfolio-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: var(--space-md);
    }
    .portfolio-item {
      padding: var(--space-lg);
    }
    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .coin-info {
      display: flex;
      align-items: center;
      gap: var(--space-md);
    }
    .coin-name {
      margin: 0;
      font-size: 1.125rem;
    }
    .item-value {
      text-align: right;
    }
    .value {
      font-weight: 700;
      font-size: 1.125rem;
      margin: 0 0 0.25rem 0;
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
