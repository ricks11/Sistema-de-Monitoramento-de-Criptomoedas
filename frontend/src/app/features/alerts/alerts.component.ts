import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-alerts',
  template: `
    <div class="alerts-wrapper">
      <header class="page-header">
        <div>
          <h2 class="page-title">Alertas de Preço</h2>
          <p class="text-muted">Seja notificado instantaneamente quando o mercado atingir os seus objetivos.</p>
        </div>
        <button class="btn btn-primary" (click)="createAlert()">
          <span class="material-symbols-outlined">add_alert</span>
          Criar Alerta
        </button>
      </header>

      <div *ngIf="isLoading" class="loading-grid">
        <app-loading-skeleton height="100px" *ngFor="let i of [1,2,3]"></app-loading-skeleton>
      </div>

      <div *ngIf="!isLoading && alerts.length > 0" class="alerts-grid">
        <div class="card alert-item" *ngFor="let alert of alerts">
          <div class="alert-content">
            <div class="alert-header">
              <div class="coin-tag">
                <app-coin-avatar [symbol]="alert.symbol" [size]="28"></app-coin-avatar>
                <span class="symbol">{{ alert.symbol }}</span>
              </div>
              <div class="status-indicator" [class.active]="true">
                <span class="dot"></span>
                Ativo
              </div>
            </div>
            <div class="alert-body">
              <p class="condition">
                Preço {{ alert.condition === 'above' ? 'subir acima de' : 'cair abaixo de' }} 
              </p>
              <h3 class="target font-mono">{{ alert.target_price | currency }}</h3>
            </div>
          </div>
          <div class="alert-actions">
            <button class="btn-action" (click)="deleteAlert(alert.id)" title="Eliminar Alerta">
              <span class="material-symbols-outlined">delete</span>
            </button>
          </div>
        </div>
      </div>

      <app-empty-state 
        *ngIf="!isLoading && alerts.length === 0"
        icon="notifications_active" 
        title="Sem alertas configurados" 
        message="Configure alertas inteligentes para monitorizar o mercado por si 24/7."
        actionLabel="Criar Alerta de Preço"
        (action)="createAlert()">
      </app-empty-state>
    </div>
  `,
  styles: [`
    .alerts-wrapper {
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

    .alerts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: var(--space-lg);
    }

    .loading-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: var(--space-lg);
    }

    .alert-item {
      display: flex;
      justify-content: space-between;
      padding: var(--space-lg);
      border-left: 4px solid var(--accent);
    }

    .alert-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: var(--space-md);
    }

    .alert-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .coin-tag {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background-color: var(--bg-subtle);
      padding: 0.25rem 0.75rem 0.25rem 0.25rem;
      border-radius: var(--radius-full);
      border: 1px solid var(--border-subtle);
    }

    .symbol {
      font-weight: 700;
      font-size: 0.875rem;
      color: var(--text-primary);
    }

    .status-indicator {
      display: flex;
      align-items: center;
      gap: 0.375rem;
      font-size: 0.625rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-muted);
    }

    .status-indicator.active {
      color: var(--positive);
    }

    .dot {
      width: 6px;
      height: 6px;
      background-color: currentColor;
      border-radius: 50%;
      box-shadow: 0 0 8px currentColor;
    }

    .alert-body {
      display: flex;
      flex-direction: column;
      gap: 0.125rem;
    }

    .condition {
      font-size: 0.75rem;
      color: var(--text-secondary);
      margin: 0;
    }

    .target {
      font-size: 1.5rem;
      font-weight: 700;
      margin: 0;
      color: var(--text-primary);
    }

    .btn-action {
      background: none;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      padding: 0.5rem;
      border-radius: var(--radius-md);
      transition: var(--transition-fast);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .btn-action:hover {
      color: var(--negative);
      background-color: var(--negative-bg);
    }
  `]
})
export class AlertsComponent implements OnInit {
  alerts: any[] = [];
  isLoading = true;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadAlerts();
  }

  loadAlerts() {
    this.isLoading = true;
    this.apiService.getAlerts().subscribe({
      next: (data) => {
        // Fallback mock data
        this.alerts = data.length > 0 ? data : [
          { id: '1', symbol: 'BTC', target_price: 70000, condition: 'above' },
          { id: '2', symbol: 'ETH', target_price: 3000, condition: 'below' }
        ];
        this.isLoading = false;
      },
      error: () => {
        this.alerts = [
          { id: '1', symbol: 'BTC', target_price: 70000, condition: 'above' },
          { id: '2', symbol: 'ETH', target_price: 3000, condition: 'below' }
        ];
        this.isLoading = false;
      }
    });
  }

  createAlert() {
    console.log('Abrir modal de criação de alerta');
  }

  deleteAlert(id: string) {
    this.alerts = this.alerts.filter(a => a.id !== id);
    console.log('Eliminar alerta:', id);
  }
}
