import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-section-header',
  template: `
    <div class="section-header">
      <div class="title-container">
        <h2 class="title">{{ title }}</h2>
        <p class="subtitle text-secondary" *ngIf="subtitle">{{ subtitle }}</p>
      </div>
      <div class="cta-container">
        <ng-content select="[cta]"></ng-content>
      </div>
    </div>
  `,
  styles: [`
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: var(--space-lg);
      gap: var(--space-md);
    }
    .title {
      font-size: 1.25rem;
      margin: 0;
    }
    .subtitle {
      font-size: 0.875rem;
      margin-top: 0.25rem;
    }
  `]
})
export class SectionHeaderComponent {
  @Input() title: string | null = '';
  @Input() subtitle?: string | null;
}
