import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-alerts',
  template: `
    <div class="max-w-5xl mx-auto">
      <!-- Page Header -->
      <div class="flex justify-between items-center mb-lg">
        <h2 class="font-h1 text-h1 text-on-background">Alertas de Preço</h2>
        <button (click)="openModal()" class="flex items-center gap-xs font-label text-label bg-primary text-on-primary px-md py-sm rounded-lg hover:bg-primary-fixed-dim transition-colors">
          <span class="material-symbols-outlined" style="font-size: 16px;">add</span>
          Novo alerta
        </button>
      </div>

      <!-- Filters -->
      <div class="flex gap-sm mb-xl">
        <button (click)="filter = 'all'" [class]="filter === 'all' ? 'bg-surface-container-highest text-on-surface' : 'bg-transparent text-on-surface-variant border-outline-variant'" class="font-label text-label px-md py-xs rounded-full border transition-colors">
          Todos
        </button>
        <button (click)="filter = 'active'" [class]="filter === 'active' ? 'bg-surface-container-highest text-on-surface' : 'bg-transparent text-on-surface-variant border-outline-variant'" class="font-label text-label px-md py-xs rounded-full border transition-colors">
          Ativos
        </button>
        <button (click)="filter = 'triggered'" [class]="filter === 'triggered' ? 'bg-surface-container-highest text-on-surface' : 'bg-transparent text-on-surface-variant border-outline-variant'" class="font-label text-label px-md py-xs rounded-full border transition-colors">
          Disparados
        </button>
      </div>

      <!-- Alerts List -->
      <div class="flex flex-col gap-sm">
        <div *ngFor="let alert of filteredAlerts" 
             [class.bg-tertiary-container/10]="alert.status === 'triggered'"
             [class.border-tertiary-container/30]="alert.status === 'triggered'"
             class="bg-surface border border-outline-variant rounded-lg p-md flex items-center justify-between hover:bg-surface-container-low transition-colors">
          <!-- Left: Asset -->
          <div class="flex items-center gap-md w-1/4">
            <div [class]="alert.bgClass" class="w-[32px] h-[32px] rounded-full flex items-center justify-center font-bold text-xs border">
              {{ alert.symbol.substring(0, 1) }}
            </div>
            <div>
              <div class="font-h3 text-h3 text-on-surface">{{ alert.pair }}</div>
              <div class="font-body-sm text-body-sm text-on-surface-variant">{{ alert.name }}</div>
            </div>
          </div>
          <!-- Center: Condition -->
          <div class="flex-1 flex flex-col items-center justify-center">
            <div class="flex items-center gap-sm">
              <span class="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-xs">
                <span class="material-symbols-outlined" [class.text-primary]="alert.condition === 'above'" [class.text-error]="alert.condition === 'below'" [class.text-tertiary]="alert.status === 'triggered'" style="font-size: 16px;">
                  {{ alert.condition === 'above' ? 'arrow_upward' : 'arrow_downward' }}
                </span>
                {{ alert.condition === 'above' ? 'Acima de' : 'Abaixo de' }}
              </span>
              <span [class.line-through]="alert.status === 'triggered'" [class.opacity-50]="alert.status === 'triggered'" class="font-data-table text-data-table text-on-surface text-lg font-semibold">
                {{ alert.targetPrice | currency }}
              </span>
            </div>
            <span *ngIf="alert.status === 'triggered'" class="font-label text-label text-tertiary mt-xs">Disparado em {{ alert.triggeredAt }}</span>
          </div>
          <!-- Right: Actions & Status -->
          <div class="flex items-center justify-end gap-md w-1/4">
            <span [class]="alert.status === 'active' ? 'bg-primary-container/20 text-primary-container border-primary-container/30' : 'bg-tertiary-container text-on-tertiary-container'" class="font-label text-label px-sm py-xs rounded-full border">
              {{ alert.status === 'active' ? 'Ativo' : 'Disparado' }}
            </span>
            <div class="flex gap-xs text-on-surface-variant">
              <button class="p-xs hover:text-on-surface hover:bg-surface-container-highest rounded transition-colors"><span class="material-symbols-outlined" style="font-size: 20px;">edit</span></button>
              <button class="p-xs hover:text-error hover:bg-error-container/20 rounded transition-colors"><span class="material-symbols-outlined" style="font-size: 20px;">delete</span></button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Overlay -->
    <div *ngIf="showModal" class="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-md">
      <div class="bg-surface border border-outline-variant rounded-xl w-full max-w-md shadow-2xl overflow-hidden flex flex-col">
        <!-- Modal Header -->
        <div class="px-lg py-md border-b border-outline-variant flex justify-between items-center bg-surface-container-lowest">
          <h3 class="font-h2 text-h2 text-on-surface">Novo alerta de preço</h3>
          <button (click)="closeModal()" class="text-on-surface-variant hover:text-on-surface transition-colors">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
        <!-- Modal Body -->
        <div class="p-lg flex flex-col gap-lg">
          <div>
            <label class="block font-label text-label text-on-surface-variant mb-sm">Ativo</label>
            <div class="relative">
              <span class="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant" style="font-size: 18px;">search</span>
              <input class="w-full bg-surface-container-low border border-outline-variant rounded-lg py-sm pl-xl pr-sm font-data-table text-data-table text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all" placeholder="Pesquisar par..." type="text" value="BTC/USD"/>
            </div>
          </div>
          <div>
            <label class="block font-label text-label text-on-surface-variant mb-sm">Condição</label>
            <div class="flex bg-surface-container-low border border-outline-variant rounded-lg p-xs">
              <button class="flex-1 py-xs rounded-md bg-surface border border-outline-variant font-label text-label text-on-surface shadow-sm flex justify-center items-center gap-xs">
                Acima de <span class="material-symbols-outlined text-primary" style="font-size: 14px;">arrow_drop_up</span>
              </button>
              <button class="flex-1 py-xs rounded-md font-label text-label text-on-surface-variant hover:text-on-surface flex justify-center items-center gap-xs transition-colors">
                Abaixo de <span class="material-symbols-outlined text-error" style="font-size: 14px;">arrow_drop_down</span>
              </button>
            </div>
          </div>
          <div>
            <label class="block font-label text-label text-on-surface-variant mb-sm">Preço Alvo</label>
            <div class="relative">
              <span class="absolute left-sm top-1/2 -translate-y-1/2 font-data-table text-data-table text-on-surface-variant">$</span>
              <input class="w-full bg-surface border border-outline-variant rounded-lg py-sm pl-xl pr-sm font-data-table text-data-table text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all text-right" type="text" value="68,500.00"/>
            </div>
          </div>
        </div>
        <!-- Modal Footer -->
        <div class="px-lg py-md border-t border-outline-variant flex justify-end gap-sm bg-surface-container-lowest">
          <button (click)="closeModal()" class="font-label text-label px-md py-sm rounded-lg border border-outline-variant text-on-surface hover:bg-surface-container-highest transition-colors">
            Cancelar
          </button>
          <button class="font-label text-label px-md py-sm rounded-lg bg-primary text-on-primary hover:bg-primary-fixed-dim transition-colors">
            Salvar Alerta
          </button>
        </div>
      </div>
    </div>
  `
})
export class AlertsComponent implements OnInit {
  filter: 'all' | 'active' | 'triggered' = 'all';
  alerts: any[] = [];
  showModal = false;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadAlerts();
  }

  loadAlerts() {
    this.apiService.getAlerts().subscribe({
      next: (data) => {
        this.alerts = data.length > 0 ? data : this.getMockData();
      },
      error: () => {
        this.alerts = this.getMockData();
      }
    });
  }

  get filteredAlerts() {
    if (this.filter === 'all') return this.alerts;
    return this.alerts.filter(a => a.status === this.filter);
  }

  getMockData() {
    return [
      { pair: 'BTC/USD', name: 'Bitcoin', symbol: 'BTC', condition: 'above', targetPrice: 70000, status: 'active', bgClass: 'bg-[#F7931A]/20 text-[#F7931A] border-[#F7931A]/30' },
      { pair: 'ETH/USD', name: 'Ethereum', symbol: 'ETH', condition: 'below', targetPrice: 2800, status: 'active', bgClass: 'bg-[#627EEA]/20 text-[#627EEA] border-[#627EEA]/30' },
      { pair: 'SOL/USD', name: 'Solana', symbol: 'SOL', condition: 'above', targetPrice: 150, status: 'triggered', triggeredAt: '07/05 14:32', bgClass: 'bg-surface-container-high border-outline-variant text-on-surface' }
    ];
  }

  openModal() { this.showModal = true; }
  closeModal() { this.showModal = false; }
}
