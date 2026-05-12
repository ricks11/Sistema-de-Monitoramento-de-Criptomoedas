import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-portfolio',
  template: `
    <!-- Header & CTA Row -->
    <div class="flex items-end justify-between mb-sm">
      <div>
        <h1 class="font-h2 text-h2 text-on-surface">Vista de Portfólio</h1>
        <p class="font-body-sm text-body-sm text-on-surface-variant mt-1">Gestão e análise de ativos digitais.</p>
      </div>
      <button class="flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-xl font-label text-label hover:bg-primary-fixed-dim transition-colors shadow-sm">
        <span class="material-symbols-outlined text-[16px]">add</span>
        Adicionar activo
      </button>
    </div>

    <!-- Summary Bento Grid -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-lg">
      <!-- Main Balance Card -->
      <div class="bg-surface-container-low border border-outline-variant rounded-xl p-lg flex flex-col justify-between col-span-1 md:col-span-2 relative overflow-hidden">
        <div class="absolute top-0 right-0 p-lg opacity-10">
          <span class="material-symbols-outlined text-[120px]">account_balance_wallet</span>
        </div>
        <div>
          <h2 class="font-label text-label text-on-surface-variant uppercase tracking-wider mb-2">Valor Total</h2>
          <div class="font-data-table text-h1 text-on-surface font-bold tracking-tight">{{ totalValue | currency }}</div>
        </div>
        <div class="mt-xl flex items-center gap-6">
          <div>
            <p class="font-label text-label text-on-surface-variant mb-1">P&L Total</p>
            <div class="flex items-center gap-2">
              <span class="font-data-table text-body-lg text-primary font-medium">+{{ totalProfit | currency }}</span>
              <span class="flex items-center font-data-table text-label text-primary bg-surface-container-highest px-2 py-0.5 rounded">
                <span class="material-symbols-outlined text-[12px] mr-1">arrow_upward</span>
                {{ profitPercentage }}%
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Composition & Quick Stats -->
      <div class="bg-surface-container-low border border-outline-variant rounded-xl p-lg flex flex-col">
        <h2 class="font-label text-label text-on-surface-variant uppercase tracking-wider mb-4">Composição</h2>
        <div class="flex-1 flex items-center gap-6">
          <!-- Mini Donut -->
          <div class="relative w-20 h-20 donut-chart flex items-center justify-center shrink-0">
            <div class="w-14 h-14 donut-hole"></div>
          </div>
          <!-- Legend / Stats -->
          <div class="space-y-3 w-full">
            <div class="flex justify-between items-center">
              <div class="flex items-center gap-2">
                <div class="w-2 h-2 rounded-full bg-primary"></div>
                <span class="font-label text-label text-on-surface">Investido</span>
              </div>
              <span class="font-data-table text-data-table text-on-surface-variant">{{ totalInvested | currency }}</span>
            </div>
            <div class="flex justify-between items-center">
              <div class="flex items-center gap-2">
                <div class="w-2 h-2 rounded-full bg-tertiary"></div>
                <span class="font-label text-label text-on-surface">Lucro</span>
              </div>
              <span class="font-data-table text-data-table text-on-surface-variant">{{ totalProfit | currency }}</span>
            </div>
            <div class="pt-2 border-t border-outline-variant flex justify-between items-center">
              <span class="font-label text-label text-on-surface-variant">Melhor Ativo</span>
              <span class="font-data-table text-data-table text-on-surface font-medium">{{ bestAsset.symbol }} <span class="text-primary text-[12px]">▲{{ bestAsset.change }}%</span></span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Assets Table -->
    <section class="bg-surface-container-low border border-outline-variant rounded-xl overflow-hidden">
      <div class="p-4 border-b border-outline-variant bg-surface-container flex items-center justify-between">
        <h3 class="font-body-sm text-body-sm font-medium text-on-surface">Os Meus Activos</h3>
        <button class="text-on-surface-variant hover:text-on-surface transition-colors">
          <span class="material-symbols-outlined text-[20px]">filter_list</span>
        </button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-container-lowest border-b border-outline-variant">
              <th class="font-label text-label text-on-surface-variant uppercase py-3 px-4 font-normal">Moeda</th>
              <th class="font-label text-label text-on-surface-variant uppercase py-3 px-4 text-right font-normal">Quantidade</th>
              <th class="font-label text-label text-on-surface-variant uppercase py-3 px-4 text-right font-normal">Preço Médio</th>
              <th class="font-label text-label text-on-surface-variant uppercase py-3 px-4 text-right font-normal">Preço Actual</th>
              <th class="font-label text-label text-on-surface-variant uppercase py-3 px-4 text-right font-normal">Valor Total</th>
              <th class="font-label text-label text-on-surface-variant uppercase py-3 px-4 text-right font-normal">P&L</th>
              <th class="font-label text-label text-on-surface-variant uppercase py-3 px-4 text-right font-normal">P&L%</th>
              <th class="font-label text-label text-on-surface-variant uppercase py-3 px-4 text-center font-normal">Acções</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-outline-variant">
            <tr *ngFor="let asset of assets" class="hover:bg-surface-container-highest transition-colors group">
              <td class="py-3 px-4 flex items-center gap-3">
                <div class="w-6 h-6 rounded-full bg-surface-bright flex items-center justify-center text-on-surface font-label text-[10px] font-bold border border-outline-variant">
                  {{ asset.symbol.substring(0, 3) }}
                </div>
                <div>
                  <div class="font-body-sm text-body-sm text-on-surface font-medium">{{ asset.name }}</div>
                  <div class="font-label text-label text-on-surface-variant">{{ asset.symbol }}</div>
                </div>
              </td>
              <td class="py-3 px-4 text-right font-data-table text-data-table text-on-surface">{{ asset.quantity }}</td>
              <td class="py-3 px-4 text-right font-data-table text-data-table text-on-surface-variant">{{ asset.avgPrice | currency }}</td>
              <td class="py-3 px-4 text-right font-data-table text-data-table text-on-surface">{{ asset.currentPrice | currency }}</td>
              <td class="py-3 px-4 text-right font-data-table text-data-table text-on-surface font-medium">{{ asset.totalValue | currency }}</td>
              <td class="py-3 px-4 text-right font-data-table text-data-table" [class.text-primary]="asset.pl >= 0" [class.text-error]="asset.pl < 0">
                {{ asset.pl >= 0 ? '+' : '' }}{{ asset.pl | currency }}
              </td>
              <td class="py-3 px-4 text-right font-data-table text-data-table" [class.text-primary]="asset.plPercentage >= 0" [class.text-error]="asset.plPercentage < 0">
                <div class="flex justify-end items-center gap-1">
                  <span class="material-symbols-outlined text-[14px]">{{ asset.plPercentage >= 0 ? 'arrow_upward' : 'arrow_downward' }}</span>
                  {{ abs(asset.plPercentage) }}%
                </div>
              </td>
              <td class="py-3 px-4 text-center">
                <div class="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button class="text-on-surface-variant hover:text-on-surface transition-colors p-1"><span class="material-symbols-outlined text-[18px]">edit</span></button>
                  <button (click)="removeAsset(asset)" class="text-on-surface-variant hover:text-error transition-colors p-1"><span class="material-symbols-outlined text-[18px]">delete</span></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `,
  styles: [`
    .donut-chart {
        background: conic-gradient(
            #bdc2ff 0% 45%, 
            #f7bd3e 45% 75%, 
            #818cf8 75% 90%, 
            #33343c 90% 100%
        );
        border-radius: 50%;
    }
    .donut-hole {
        background-color: var(--surface-container-low);
        border-radius: 50%;
    }
  `]
})
export class PortfolioComponent implements OnInit {
  assets: any[] = [];
  totalValue = 0;
  totalProfit = 0;
  totalInvested = 0;
  profitPercentage = 0;
  bestAsset = { symbol: '---', change: 0 };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadPortfolio();
  }

  loadPortfolio() {
    this.apiService.getPortfolio().subscribe({
      next: (data) => {
        this.assets = data.length > 0 ? data : this.getMockData();
        this.calculateStats();
      },
      error: () => {
        this.assets = this.getMockData();
        this.calculateStats();
      }
    });
  }

  getMockData() {
    return [
      { name: 'Bitcoin', symbol: 'BTC', quantity: 2.45, avgPrice: 38200, currentPrice: 42150, totalValue: 103267.5, pl: 9677.5, plPercentage: 10.34 },
      { name: 'Ethereum', symbol: 'ETH', quantity: 15.0, avgPrice: 1850, currentPrice: 2250, totalValue: 33750, pl: 6000, plPercentage: 21.62 },
      { name: 'Solana', symbol: 'SOL', quantity: 125.5, avgPrice: 115, currentPrice: 98.5, totalValue: 12361.75, pl: -2070.75, plPercentage: -14.34 }
    ];
  }

  calculateStats() {
    this.totalValue = this.assets.reduce((acc, curr) => acc + curr.totalValue, 0);
    this.totalProfit = this.assets.reduce((acc, curr) => acc + curr.pl, 0);
    this.totalInvested = this.totalValue - this.totalProfit;
    this.profitPercentage = (this.totalProfit / this.totalInvested) * 100;
    this.bestAsset = this.assets.reduce((prev, current) => (prev.plPercentage > current.plPercentage) ? prev : current);
  }

  abs(val: number) { return Math.abs(val); }

  removeAsset(asset: any) {
    // Implementar lógica de remoção
  }
}
