import { Component, OnInit } from '@angular/core';
import { NotificationService, Toast } from '../../core/services/notification.service';

@Component({
  selector: 'app-toast-container',
  template: `
    <div class="toast-container">
      <div *ngFor="let toast of toasts" class="toast" [class]="toast.type">
        <span class="message">{{ toast.message }}</span>
        <button class="close-btn" (click)="remove(toast.id)">&times;</button>
      </div>
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed;
      bottom: var(--space-lg);
      right: var(--space-lg);
      z-index: 1000;
      display: flex;
      flex-direction: column;
      gap: var(--space-sm);
    }
    .toast {
      padding: var(--space-md) var(--space-lg);
      border-radius: var(--radius-md);
      color: white;
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-width: 250px;
      box-shadow: var(--shadow-lg);
      animation: slideIn 0.3s ease-out;
    }
    .success { background-color: var(--positive); }
    .error { background-color: var(--negative); }
    .info { background-color: var(--info); }
    .warning { background-color: var(--warning); }
    
    .close-btn {
      background: none;
      border: none;
      color: white;
      font-size: 1.25rem;
      cursor: pointer;
      margin-left: var(--space-md);
    }
    
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
  `]
})
export class ToastContainerComponent implements OnInit {
  toasts: Toast[] = [];

  constructor(private notificationService: NotificationService) {}

  ngOnInit() {
    this.notificationService.toasts$.subscribe(toasts => {
      this.toasts = toasts;
    });
  }

  remove(id: number) {
    this.notificationService.remove(id);
  }
}
