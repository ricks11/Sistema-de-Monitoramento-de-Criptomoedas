import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-favorites',
  template: `
    <div class="max-w-[1440px] mx-auto mt-lg">
      <!-- View Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-lg gap-md">
        <div class="flex items-center gap-md">
          <h2 class="font-h1 text-h1 text-on-surface tracking-tight">Favoritos</h2>
          <span class="bg-surface-container-highest text-on-surface-variant font-label text-label px-2 py-1 rounded-full border border-outline-variant/50">
            {{ favorites.length }} moedas
          </span>
        </div>
        <!-- Sorting Dropdown -->
        <div class="relative inline-block text-left">
          <button class="inline-flex justify-between w-full rounded-lg border border-outline-variant bg-surface-container-low px-md py-2 text-sm font-body-sm text-on-surface shadow-sm hover:bg-surface-container transition-colors focus:outline-none focus:ring-1 focus:ring-primary items-center gap-2">
            Maior ganho
            <span class="material-symbols-outlined text-[18px] text-on-surface-variant">expand_more</span>
          </button>
        </div>
      </div>

      <!-- Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-md lg:gap-lg">
        <!-- Coin Card -->
        <div *ngFor="let coin of favorites" class="group bg-surface-container-low border border-outline-variant rounded-lg p-lg relative transition-all duration-300 hover:bg-surface-container hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:border-outline cursor-pointer flex flex-col h-full">
          <!-- Top -->
          <div class="flex items-start justify-between mb-md">
            <div class="flex items-center gap-sm">
              <div [class]="'w-10 h-10 rounded-full flex items-center justify-center text-on-primary-fixed font-bold text-lg shadow-inner ' + coin.bgClass">
                {{ coin.symbol.substring(0, 1) }}
              </div>
              <div>
                <h3 class="font-h3 text-h3 text-on-surface leading-none">{{ coin.name }}</h3>
                <span class="font-body-sm text-body-sm text-on-surface-variant uppercase tracking-wider text-[11px]">{{ coin.symbol }}</span>
              </div>
            </div>
            <button (click)="toggleFavorite(coin)" class="text-primary hover:scale-110 transition-transform focus:outline-none p-1 -mr-1 -mt-1 rounded-full hover:bg-surface-variant">
              <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">star</span>
            </button>
          </div>

          <!-- Price & Sparkline -->
          <div class="flex items-end justify-between mt-auto mb-lg">
            <div>
              <div class="flex items-center gap-sm mb-1">
                <span class="font-data-table text-[24px] font-bold text-on-surface tracking-tight">{{ coin.price | currency }}</span>
              </div>
              <span [class]="coin.change >= 0 ? 'text-secondary bg-secondary/10 border-secondary/20' : 'text-error bg-error/10 border-error/20'" 
                    class="font-label text-label flex items-center gap-1 px-1.5 py-0.5 rounded border w-max">
                <span class="material-symbols-outlined text-[14px]">{{ coin.change >= 0 ? 'trending_up' : 'trending_down' }}</span>
                {{ coin.change >= 0 ? '+' : '' }}{{ coin.change }}% (24h)
              </span>
            </div>
            <!-- Sparkline -->
            <div class="w-[100px] h-[40px] opacity-70 group-hover:opacity-100 transition-opacity">
              <svg [class]="coin.change >= 0 ? 'stroke-secondary' : 'stroke-error'" class="w-full h-full fill-none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 100 40">
                <path [attr.d]="coin.sparkline"></path>
                <path [class]="coin.change >= 0 ? 'fill-secondary/10' : 'fill-error/10'" class="stroke-none" [attr.d]="coin.sparklineArea"></path>
              </svg>
            </div>
          </div>

          <!-- Footer -->
          <div class="flex items-center justify-between pt-sm border-t border-outline-variant/40 mt-auto">
            <span class="font-body-sm text-body-sm text-on-surface-variant text-[12px]">Vol: {{ coin.volume }}</span>
            <span class="font-label text-label text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1">
              Ver detalhes
              <span class="material-symbols-outlined text-[14px]">arrow_forward</span>
            </span>
          </div>
        </div>
      </div>
      
      <!-- Empty State -->
      <div *ngIf="favorites.length === 0" class="flex flex-col items-center justify-center py-xxl bg-surface-container-low border border-outline-variant border-dashed rounded-xl">
        <span class="material-symbols-outlined text-[48px] text-on-surface-variant/30 mb-md">star_outline</span>
        <h3 class="text-on-surface font-medium">Nenhum favorito encontrado</h3>
        <p class="text-on-surface-variant text-body-sm mb-lg">Marque as suas moedas preferidas para as acompanhar aqui.</p>
        <button routerLink="/dashboard" class="bg-primary text-on-primary px-lg py-2 rounded-lg font-medium">Explorar Mercado</button>
      </div>
    </div>
  `
})
export class FavoritesComponent implements OnInit {
  favorites: any[] = [];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadFavorites();
  }

  loadFavorites() {
    this.apiService.getFavorites().subscribe({
      next: (data) => {
        this.favorites = data.length > 0 ? data : this.getMockData();
      },
      error: () => {
        this.favorites = this.getMockData();
      }
    });
  }

  getMockData() {
    return [
      { name: 'Bitcoin', symbol: 'BTC', price: 64230, change: 4.2, volume: '$32.4B', bgClass: 'bg-gradient-to-br from-[#F7931A] to-[#D97900]', sparkline: 'M0 30 Q 10 25, 20 28 T 40 20 T 60 15 T 80 5 T 100 10', sparklineArea: 'M0 30 Q 10 25, 20 28 T 40 20 T 60 15 T 80 5 T 100 10 L 100 40 L 0 40 Z' },
      { name: 'Ethereum', symbol: 'ETH', price: 3450.12, change: 2.1, volume: '$15.2B', bgClass: 'bg-gradient-to-br from-[#627EEA] to-[#4A5FC1]', sparkline: 'M0 25 L 20 28 L 40 22 L 60 18 L 80 20 L 100 12', sparklineArea: 'M0 25 L 20 28 L 40 22 L 60 18 L 80 20 L 100 12 L 100 40 L 0 40 Z' },
      { name: 'Solana', symbol: 'SOL', price: 145.8, change: -1.4, volume: '$4.8B', bgClass: 'bg-gradient-to-br from-[#14F195] to-[#9945FF]', sparkline: 'M0 15 L 20 12 L 40 25 L 60 20 L 80 30 L 100 28', sparklineArea: 'M0 15 L 20 12 L 40 25 L 60 20 L 80 30 L 100 28 L 100 40 L 0 40 Z' }
    ];
  }

  toggleFavorite(coin: any) {
    // Implement logic to remove from favorites
  }
}
