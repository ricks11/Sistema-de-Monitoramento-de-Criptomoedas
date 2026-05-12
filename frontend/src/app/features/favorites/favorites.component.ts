import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-favorites',
  template: `
    <div class="favorites-container">
      <app-section-header title="Favoritos" subtitle="As suas moedas preferidas num só lugar."></app-section-header>
      
      <div *ngIf="isLoading" style="padding: 2rem;">
        <app-loading-skeleton height="60px" marginBottom="1rem"></app-loading-skeleton>
        <app-loading-skeleton height="60px" marginBottom="1rem"></app-loading-skeleton>
        <app-loading-skeleton height="60px" marginBottom="1rem"></app-loading-skeleton>
      </div>

      <div *ngIf="!isLoading && favorites.length > 0" class="favorites-list card">
        <table class="favorites-table">
          <thead>
            <tr>
              <th>Moeda</th>
              <th>Preço Atual</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let fav of favorites">
              <td>
                <div class="coin-info">
                  <app-coin-avatar [symbol]="fav.symbol" [size]="40"></app-coin-avatar>
                  <span class="symbol">{{ fav.symbol }}</span>
                </div>
              </td>
              <td>{{ fav.currentPrice | currency }}</td>
              <td>
                <button class="btn-icon" (click)="removeFavorite(fav.id)">
                  <span class="material-symbols-outlined">delete</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <app-empty-state 
        *ngIf="!isLoading && favorites.length === 0"
        icon="star" 
        title="Nenhum favorito" 
        message="Marque as moedas com uma estrela para as ver aqui rapidamente."
        actionLabel="Explorar Moedas"
        (action)="exploreMoedas()">
      </app-empty-state>
    </div>
  `,
  styles: [`
    .favorites-list {
      padding: 0;
      overflow: hidden;
    }
    .favorites-table {
      width: 100%;
      border-collapse: collapse;
    }
    .favorites-table th {
      text-align: left;
      padding: var(--space-md);
      border-bottom: 1px solid var(--border);
      color: var(--text-muted);
      font-size: 0.875rem;
    }
    .favorites-table td {
      padding: var(--space-md);
      border-bottom: 1px solid var(--border);
    }
    .coin-info {
      display: flex;
      align-items: center;
      gap: var(--space-md);
    }
    .symbol {
      font-weight: 600;
    }
    .btn-icon {
      background: none;
      border: none;
      color: var(--negative);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0.5rem;
      border-radius: var(--radius-md);
      transition: var(--transition-fast);
    }
    .btn-icon:hover {
      background-color: rgba(239, 68, 68, 0.1);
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
