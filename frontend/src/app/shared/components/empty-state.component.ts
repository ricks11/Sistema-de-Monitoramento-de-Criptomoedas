import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  template: `
    <div class="empty-state">
      <div class="icon-container">
        <span class="material-symbols-outlined">{{ icon }}</span>
      </div>
      <h3 class="title">{{ title }}</h3>
      <p class="message text-secondary">{{ message }}</p>
      <button class="btn btn-primary" *ngIf="actionLabel" (click)="action.emit()">
        {{ actionLabel }}
      </button>
    </div>
  `,
  styles: [`
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: var(--space-xxl) var(--space-md);
      text-align: center;
      background-color: var(--bg-card);
      border: 1px dashed var(--border);
      border-radius: var(--radius-xl);
    }
    .icon-container {
      width: 64px;
      height: 64px;
      background-color: var(--bg-subtle);
      border-radius: var(--radius-full);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: var(--space-md);
    }
    .material-symbols-outlined {
      font-size: 32px;
      color: var(--text-muted);
    }
    .title {
      font-size: 1.125rem;
      margin-bottom: 0.5rem;
    }
    .message {
      font-size: 0.875rem;
      max-width: 300px;
      margin-bottom: var(--space-lg);
    }
  `]
})
export class EmptyStateComponent {
  @Input() icon: string = 'folder_open';
  @Input() title: string = 'Sem dados';
  @Input() message: string = 'Não foram encontrados registos para mostrar.';
  @Input() actionLabel?: string;
  @Output() action = new EventEmitter<void>();
}
