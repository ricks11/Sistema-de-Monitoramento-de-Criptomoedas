import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-price-badge',
  template: `
    <span class="price-badge" [class.positive]="value >= 0" [class.negative]="value < 0">
      <span class="icon">{{ value >= 0 ? '▲' : '▼' }}</span>
      <span class="percentage">{{ absValue | number:'1.2-2' }}%</span>
    </span>
  `,
  styles: [`
    .price-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      padding: 0.125rem 0.5rem;
      border-radius: var(--radius-full);
      font-size: 0.75rem;
      font-weight: 600;
    }
    .positive {
      background-color: rgba(16, 185, 129, 0.1);
      color: var(--positive);
    }
    .negative {
      background-color: rgba(239, 68, 68, 0.1);
      color: var(--negative);
    }
    .icon {
      font-size: 0.625rem;
    }
  `]
})
export class PriceBadgeComponent {
  @Input() value: number = 0;

  get absValue(): number {
    return Math.abs(this.value);
  }
}
