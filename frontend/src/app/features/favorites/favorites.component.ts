import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-favorites',
  template: `
    <div class="favorites-wrapper">
      <header class="page-header">
        <div>
          <h2 class="page-title">Favoritos</h2>
          <p class="text-muted">As suas moedas preferidas monitorizadas num só lugar.</p>
        </div>
      </header>
      
      <div *ngIf="isLoading" class="loading-state">
        <app-loading-skeleton height="64px" marginBottom="12px" *ngFor="let i of [1,2,3,4]"></app-loading-skeleton>
      </div>

      <div *ngIf="!isLoading && favorites.length > 0" class="card favorites-card">
        <div class="table-container">
          <table class="favorites-table">
            <thead>
              <tr>
                <th>Moeda</th>
                <th class="text-right">Preço Atual</th>
                <th class="text-center">Ações</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let fav of favorites" class="hover-row">
                <td>
                  <div class="coin-cell">
                    <app-coin-avatar [symbol]="fav.symbol" [size]="36"></app-coin-avatar>
                    <div class="coin-meta">
                      <span class="coin-symbol font-bold">{{ fav.symbol }}</span>
                      <span class="text-muted text-xs">Market Cap #{{ $any(fav).rank || '?' }}</span>
                    </div>
                  </div>
                </td>
                <td class="text-right font-mono font-bold">{{ fav.currentPrice | currency }}</td>
                <td class="text-center">
                  <button class="btn-action btn-delete" (click)="removeFavorite(fav.id)" title="Remover dos favoritos">
                    <span class="material-symbols-outlined">star</span>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <app-empty-state 
        *ngIf="!isLoading && favorites.length === 0"
        icon="star" 
        title="Nenhum favorito" 
        message="Marque as moedas com uma estrela na Dashboard para as ver aqui rapidamente."
        actionLabel="Explorar Moedas"
        (action)="exploreMoedas()">
      </app-empty-state>
    </div>
  `,
  styles: [`
    .favorites-wrapper {
      display: flex;
      flex-direction: column;
      gap: var(--space-xl);
    }

    .page-header {
      margin-bottom: var(--space-md);
    }

    .page-title {
      font-size: 1.5rem;
      font-weight: 700;
      margin-bottom: 0.25rem;
    }

    .favorites-card {
      padding: 0;
      overflow: hidden;
    }

    .table-container {
      width: 100%;
    }

    .coin-cell {
      display: flex;
      align-items: center;
      gap: var(--space-md);
    }

    .coin-meta {
      display: flex;
      flex-direction: column;
    }

    .coin-symbol {
      color: var(--text-primary);
    }

    .text-right { text-align: right; }
    .text-center { text-align: center; }
    .font-bold { font-weight: 700; }
    .text-xs { font-size: 0.75rem; }

    .btn-action {
      background: none;
      border: none;
      cursor: pointer;
      padding: 0.5rem;
      border-radius: var(--radius-md);
      transition: var(--transition-fast);
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .btn-delete {
      color: var(--warning);
    }

    .btn-delete:hover {
      background-color: rgba(245, 158, 11, 0.1);
      transform: scale(1.1);
    }

    .hover-row:hover td {
      background-color: var(--bg-subtle);
    }

    .loading-state {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
  `]
})
export class FavoritesComponent implements OnInit {
  favorites: any[] = [];
  isLoading = true;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadFavorites();
  }

  loadFavorites() {
    this.isLoading = true;
    this.apiService.getFavorites().subscribe({
      next: (data) => {
        // Fallback mock data
        this.favorites = data.length > 0 ? data : [
          { id: '1', symbol: 'BTC', currentPrice: 65000 },
          { id: '2', symbol: 'ETH', currentPrice: 3400 },
          { id: '3', symbol: 'SOL', currentPrice: 145 }
        ];
        this.isLoading = false;
      },
      error: () => {
        this.favorites = [
          { id: '1', symbol: 'BTC', currentPrice: 65000 },
          { id: '2', symbol: 'ETH', currentPrice: 3400 },
          { id: '3', symbol: 'SOL', currentPrice: 145 }
        ];
        this.isLoading = false;
      }
    });
  }

  removeFavorite(id: string) {
    this.favorites = this.favorites.filter(f => f.id !== id);
    console.log('Remover favorito:', id);
  }

  exploreMoedas() {
    console.log('Navegar para lista de moedas');
  }
}
