import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  template: `
    <div class="card stat-card">
      <span class="label text-muted">{{ label }}</span>
      <div class="value-container">
        <h3 class="value">{{ value }}</h3>
        <ng-content select="[badge]"></ng-content>
      </div>
      <p class="subtext text-muted" *ngIf="subtext">{{ subtext }}</p>
    </div>
  `,
  styles: [`
    .stat-card {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .label {
      font-size: 0.875rem;
      font-weight: 500;
    }
    .value-container {
      display: flex;
      align-items: baseline;
      gap: 0.75rem;
    }
    .value {
      font-size: 1.5rem;
      margin: 0;
    }
    .subtext {
      font-size: 0.75rem;
      margin: 0;
    }
  `]
})
export class StatCardComponent {
  @Input() label: string = '';
  @Input() value: string | number | null = '';
  @Input() subtext?: string | null;
}
