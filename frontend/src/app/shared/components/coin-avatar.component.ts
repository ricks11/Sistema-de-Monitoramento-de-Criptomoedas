import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-coin-avatar',
  template: `
    <div class="coin-avatar" [style.width.px]="size" [style.height.px]="size">
      <img [src]="src" [alt]="alt" [style.width.px]="size" [style.height.px]="size" 
           (error)="handleError($event)">
      <div *ngIf="showFallback" class="fallback" [style.font-size.px]="size/2.5">
        {{ symbol | uppercase }}
      </div>
    </div>
  `,
  styles: [`
    .coin-avatar {
      position: relative;
      border-radius: var(--radius-full);
      overflow: hidden;
      background-color: var(--bg-subtle);
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--border);
    }
    img {
      object-fit: cover;
    }
    .fallback {
      font-weight: 600;
      color: var(--text-secondary);
    }
  `]
})
export class CoinAvatarComponent {
  @Input() src: string = '';
  @Input() alt: string = '';
  @Input() symbol: string = '';
  @Input() size: 24 | 40 | 64 = 40;

  showFallback = false;

  handleError(event: any) {
    this.showFallback = true;
    event.target.style.display = 'none';
  }
}
