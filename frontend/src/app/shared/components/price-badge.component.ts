import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-price-badge',
  template: `
    <span class="price-badge" [class.positive]="value >= 0" [class.negative]="value < 0">
      <span class="icon material-symbols-outlined">{{ value >= 0 ? 'trending_up' : 'trending_down' }}</span>
      <span class="percentage font-mono">{{ absValue | number:'1.2-2' }}%</span>
    </span>
  `,
  styles: [`
    .price-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.375rem;
      padding: 0.25rem 0.625rem;
      border-radius: var(--radius-full);
      font-size: 0.75rem;
      font-weight: 700;
      transition: var(--transition-fast);
    }
    .positive {
      background-color: var(--positive-bg);
      color: var(--positive);
    }
    .negative {
      background-color: var(--negative-bg);
      color: var(--negative);
    }
    .icon {
      font-size: 14px;
    }
    .percentage {
      letter-spacing: 0.02em;
    }
  `]
})
export class PriceBadgeComponent {
  @Input() value: number = 0;

  get absValue(): number {
    return Math.abs(this.value);
  }
}
