import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-alerts',
  template: `
    <div class="alerts-container">
      <app-section-header title="Alertas de Preço" subtitle="Seja notificado quando o mercado atingir os seus objetivos.">
        <button cta class="btn btn-primary" (click)="createAlert()">Criar Alerta</button>
      </app-section-header>

      <div *ngIf="isLoading" style="padding: 2rem;">
        <app-loading-skeleton height="80px" marginBottom="1rem"></app-loading-skeleton>
        <app-loading-skeleton height="80px" marginBottom="1rem"></app-loading-skeleton>
      </div>

      <div *ngIf="!isLoading && alerts.length > 0" class="alerts-grid">
        <div class="card alert-card" *ngFor="let alert of alerts">
          <div class="alert-info">
            <div class="coin-badge">
              <app-coin-avatar [symbol]="alert.symbol" [size]="24"></app-coin-avatar>
              <span class="symbol">{{ alert.symbol }}</span>
            </div>
            <div class="condition">
              Preço {{ alert.condition === 'above' ? 'acima de' : 'abaixo de' }} 
              <span class="target">{{ alert.target_price | currency }}</span>
            </div>
          </div>
          <div class="alert-actions">
            <button class="btn-icon" (click)="deleteAlert(alert.id)">
              <span class="material-symbols-outlined">delete</span>
            </button>
          </div>
        </div>
      </div>

      <app-empty-state 
        *ngIf="!isLoading && alerts.length === 0"
        icon="notifications_active" 
        title="Sem alertas configurados" 
        message="Configure alertas para não perder nenhuma oportunidade de mercado."
        actionLabel="Criar Alerta de Preço"
        (action)="createAlert()">
      </app-empty-state>
    </div>
  `,
  styles: [`
    .alerts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: var(--space-md);
    }
    .alert-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: var(--space-md) var(--space-lg);
    }
    .alert-info {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .coin-badge {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .symbol {
      font-weight: 700;
      font-size: 1rem;
    }
    .condition {
      font-size: 0.875rem;
      color: var(--text-secondary);
    }
    .target {
      font-weight: 600;
      color: var(--text-primary);
    }
    .btn-icon {
      background: none;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      padding: 0.5rem;
      border-radius: var(--radius-md);
      transition: var(--transition-fast);
    }
    .btn-icon:hover {
      color: var(--negative);
      background-color: rgba(239, 68, 68, 0.1);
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
