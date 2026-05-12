import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-dashboard',
  template: `
    <!-- Hero Stats -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
      <!-- Stat Card 1 -->
      <div class="bg-surface border border-outline-variant/50 rounded-lg p-md hover:bg-surface-container-lowest transition-colors group">
        <div class="flex justify-between items-start mb-2">
          <h3 class="font-label text-label text-on-surface-variant uppercase tracking-wide">Total Market Cap</h3>
          <span class="material-symbols-outlined text-on-surface-variant/50 group-hover:text-primary transition-colors text-[18px]">language</span>
        </div>
        <div class="flex items-baseline gap-2">
          <span class="font-h2 text-h2 text-on-surface font-mono">$2.41T</span>
          <span class="text-data-table text-secondary font-medium px-1.5 py-0.5 rounded bg-secondary/10">▲1.2%</span>
        </div>
      </div>
      <!-- Stat Card 2 -->
      <div class="bg-surface border border-outline-variant/50 rounded-lg p-md hover:bg-surface-container-lowest transition-colors group">
        <div class="flex justify-between items-start mb-2">
          <h3 class="font-label text-label text-on-surface-variant uppercase tracking-wide">Volume 24h</h3>
          <span class="material-symbols-outlined text-on-surface-variant/50 group-hover:text-primary transition-colors text-[18px]">bar_chart</span>
        </div>
        <div class="flex items-baseline gap-2">
          <span class="font-h2 text-h2 text-on-surface font-mono">$84.2B</span>
          <span class="text-data-table text-error font-medium px-1.5 py-0.5 rounded bg-error/10">▼3.4%</span>
        </div>
      </div>
      <!-- Stat Card 3 -->
      <div class="bg-surface border border-outline-variant/50 rounded-lg p-md hover:bg-surface-container-lowest transition-colors group">
        <div class="flex justify-between items-start mb-2">
          <h3 class="font-label text-label text-on-surface-variant uppercase tracking-wide">BTC Dominância</h3>
          <span class="material-symbols-outlined text-on-surface-variant/50 group-hover:text-primary transition-colors text-[18px]">pie_chart</span>
        </div>
        <div class="flex items-baseline gap-2">
          <span class="font-h2 text-h2 text-on-surface font-mono">52.1%</span>
          <span class="text-data-table text-secondary font-medium px-1.5 py-0.5 rounded bg-secondary/10">▲0.5%</span>
        </div>
      </div>
      <!-- Stat Card 4 -->
      <div class="bg-surface border border-outline-variant/50 rounded-lg p-md hover:bg-surface-container-lowest transition-colors group">
        <div class="flex justify-between items-start mb-2">
          <h3 class="font-label text-label text-on-surface-variant uppercase tracking-wide">Ativos Ativos</h3>
          <span class="material-symbols-outlined text-on-surface-variant/50 group-hover:text-primary transition-colors text-[18px]">format_list_bulleted</span>
        </div>
        <div class="flex items-baseline gap-2">
          <span class="font-h2 text-h2 text-on-surface font-mono">12,482</span>
        </div>
      </div>
    </div>

    <!-- Filters & Controls -->
    <div class="flex flex-col sm:flex-row justify-between items-center gap-4 bg-surface p-2 border border-outline-variant/50 rounded-lg">
      <div class="flex items-center gap-2 flex-wrap w-full sm:w-auto">
        <button class="px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-body-sm text-body-sm font-medium">Todos</button>
        <button class="px-4 py-1.5 rounded-full bg-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low border border-transparent font-body-sm text-body-sm transition-colors">Favoritos</button>
        <button class="px-4 py-1.5 rounded-full bg-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low border border-transparent font-body-sm text-body-sm transition-colors">Top 10</button>
      </div>
      <div class="flex items-center gap-3 w-full sm:w-auto">
        <div class="relative flex-1 sm:w-48">
          <span class="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[16px]">search</span>
          <input class="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-md pl-8 pr-3 py-1.5 text-on-surface text-body-sm focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none" placeholder="Pesquisar moeda..." type="text"/>
        </div>
        <div class="relative">
          <button class="flex items-center gap-2 px-3 py-1.5 bg-surface-container-lowest border border-outline-variant/50 rounded-md text-on-surface text-body-sm hover:bg-surface-container-low transition-colors">
            <span class="material-symbols-outlined text-[16px] text-on-surface-variant">sort</span>
            Ordenar por
            <span class="material-symbols-outlined text-[16px] text-on-surface-variant ml-1">expand_more</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Market Table -->
    <div class="bg-surface border border-outline-variant/50 rounded-lg overflow-hidden">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-surface-container-lowest border-b border-outline-variant/50">
            <th class="py-2 px-4 font-label text-label text-on-surface-variant uppercase tracking-wider w-12 text-center">#</th>
            <th class="py-2 px-4 font-label text-label text-on-surface-variant uppercase tracking-wider">Moeda</th>
            <th class="py-2 px-4 font-label text-label text-on-surface-variant uppercase tracking-wider text-right">Preço</th>
            <th class="py-2 px-4 font-label text-label text-on-surface-variant uppercase tracking-wider text-right">24h%</th>
            <th class="py-2 px-4 font-label text-label text-on-surface-variant uppercase tracking-wider text-right">7d%</th>
            <th class="py-2 px-4 font-label text-label text-on-surface-variant uppercase tracking-wider w-32 text-center">7d Gráfico</th>
            <th class="py-2 px-4 font-label text-label text-on-surface-variant uppercase tracking-wider text-right hidden lg:table-cell">Market Cap</th>
            <th class="py-2 px-4 font-label text-label text-on-surface-variant uppercase tracking-wider w-16 text-center">Ações</th>
          </tr>
        </thead>
        <tbody class="text-data-table font-data-table">
          <tr *ngFor="let coin of coins; let i = index" class="border-b border-outline-variant/30 hover:bg-surface-container-lowest transition-colors group">
            <td class="py-sm px-4 text-on-surface-variant text-center">{{ i + 1 }}</td>
            <td class="py-sm px-4">
              <div class="flex items-center gap-3">
                <div [class]="'w-6 h-6 rounded-full flex items-center justify-center shrink-0 ' + coin.bgClass">
                  <span [class]="'text-[10px] font-bold ' + coin.textClass">{{ coin.icon }}</span>
                </div>
                <div class="flex flex-col">
                  <span class="text-on-surface font-medium font-body-sm">{{ coin.name }}</span>
                  <span class="text-on-surface-variant text-[11px] uppercase">{{ coin.symbol }}</span>
                </div>
              </div>
            </td>
            <td class="py-sm px-4 text-right text-on-surface font-medium">{{ coin.price | currency }}</td>
            <td class="py-sm px-4 text-right">
              <span [class]="coin.change24h >= 0 ? 'text-secondary' : 'text-error'">
                {{ coin.change24h >= 0 ? '▲' : '▼' }}{{ abs(coin.change24h) }}%
              </span>
            </td>
            <td class="py-sm px-4 text-right">
              <span [class]="coin.change7d >= 0 ? 'text-secondary' : 'text-error'">
                {{ coin.change7d >= 0 ? '▲' : '▼' }}{{ abs(coin.change7d) }}%
              </span>
            </td>
            <td class="py-sm px-4 text-center">
              <svg [class]="'w-24 h-6 sparkline mx-auto ' + (coin.change7d >= 0 ? 'text-secondary' : 'text-error')" viewBox="0 0 100 20">
                <path [attr.d]="coin.sparkline"></path>
              </svg>
            </td>
            <td class="py-sm px-4 text-right text-on-surface-variant hidden lg:table-cell">{{ coin.marketCap }}</td>
            <td class="py-sm px-4 text-center">
              <div class="flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button (click)="toggleFavorite(coin)" class="text-on-surface-variant hover:text-tertiary transition-colors">
                  <span class="material-symbols-outlined text-[18px]">{{ coin.isFavorite ? 'star' : 'star_border' }}</span>
                </button>
                <button class="text-on-surface-variant hover:text-primary transition-colors">
                  <span class="material-symbols-outlined text-[18px]">add</span>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  coins: any[] = [
    { name: 'Bitcoin', symbol: 'BTC', price: 67420, change24h: 2.3, change7d: 8.4, marketCap: '$1,324.5B', icon: '₿', bgClass: 'bg-orange-500/20', textClass: 'text-orange-400', sparkline: 'M0 15 Q 10 10, 20 12 T 40 8 T 60 14 T 80 5 T 100 2', isFavorite: false },
    { name: 'Ethereum', symbol: 'ETH', price: 3521.5, change24h: -0.8, change7d: 4.2, marketCap: '$423.8B', icon: 'Ξ', bgClass: 'bg-blue-500/20', textClass: 'text-blue-400', sparkline: 'M0 5 Q 10 8, 20 6 T 40 12 T 60 10 T 80 15 T 100 18', isFavorite: false },
    { name: 'Solana', symbol: 'SOL', price: 145.2, change24h: 5.2, change7d: 12.8, marketCap: '$65.4B', icon: 'S', bgClass: 'bg-purple-500/20', textClass: 'text-purple-400', sparkline: 'M0 18 Q 10 15, 20 16 T 40 10 T 60 5 T 80 8 T 100 2', isFavorite: true },
    { name: 'BNB', symbol: 'BNB', price: 590.8, change24h: 1.1, change7d: -2.1, marketCap: '$87.2B', icon: 'B', bgClass: 'bg-yellow-500/20', textClass: 'text-yellow-400', sparkline: 'M0 10 Q 10 12, 20 8 T 40 10 T 60 6 T 80 8 T 100 4', isFavorite: false }
  ];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {}

  abs(value: number): number {
    return Math.abs(value);
  }

  toggleFavorite(coin: any) {
    coin.isFavorite = !coin.isFavorite;
  }
}
