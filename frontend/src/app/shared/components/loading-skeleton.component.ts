import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading-skeleton',
  template: `
    <div class="skeleton" [ngStyle]="{
      'width': width,
      'height': height,
      'border-radius': borderRadius
    }"></div>
  `,
  styles: [`
    .skeleton {
      background: linear-gradient(
        90deg,
        var(--bg-subtle) 25%,
        var(--border) 50%,
        var(--bg-subtle) 75%
      );
      background-size: 200% 100%;
      animation: pulse 1.5s infinite linear;
    }
    @keyframes pulse {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
  `]
})
export class LoadingSkeletonComponent {
  @Input() width: string = '100%';
  @Input() height: string = '1rem';
  @Input() borderRadius: string = 'var(--radius-md)';
}
