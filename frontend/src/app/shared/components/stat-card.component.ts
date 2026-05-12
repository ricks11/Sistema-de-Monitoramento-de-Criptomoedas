import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  template: `
    <div class="card stat-card">
      <div class="stat-header">
        <span class="label text-muted">{{ label }}</span>
        <ng-content select="[icon]"></ng-content>
      </div>
      <div class="stat-content">
        <h3 class="value font-mono">{{ value }}</h3>
        <div class="badge-container">
          <ng-content select="[badge]"></ng-content>
        </div>
      </div>
      <p class="subtext text-muted" *ngIf="subtext">{{ subtext }}</p>
    </div>
  `,
  styles: [`
    .stat-card {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      padding: var(--space-lg);
      background-color: var(--bg-card);
      border: 1px solid var(--border-subtle);
      transition: all var(--transition-normal);
    }

    .stat-card:hover {
      border-color: var(--accent);
      transform: translateY(-2px);
    }

    .stat-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .label {
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-muted);
    }

    .stat-content {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .value {
      font-size: 1.75rem;
      font-weight: 700;
      margin: 0;
      color: var(--text-primary);
      letter-spacing: -0.02em;
    }

    .badge-container {
      display: flex;
      align-items: center;
      margin-top: 0.25rem;
    }

    .subtext {
      font-size: 0.75rem;
      margin: 0;
      color: var(--text-muted);
    }
  `]
})
export class StatCardComponent {
  @Input() label: string = '';
  @Input() value: string | number | null = '';
  @Input() subtext?: string | null;
}
