import { Component, OnInit } from '@angular/core';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-theme-toggle',
  template: `
    <button class="theme-toggle" (click)="toggle()" [attr.aria-label]="isDark ? 'Mudar para modo claro' : 'Mudar para modo escuro'">
      <span class="material-symbols-outlined">
        {{ isDark ? 'light_mode' : 'dark_mode' }}
      </span>
    </button>
  `,
  styles: [`
    .theme-toggle {
      background: none;
      border: 1px solid var(--border);
      color: var(--text-primary);
      cursor: pointer;
      padding: 0.5rem;
      border-radius: var(--radius-md);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: var(--transition-fast);
    }
    .theme-toggle:hover {
      background-color: var(--bg-subtle);
    }
  `]
})
export class ThemeToggleComponent implements OnInit {
  isDark: boolean = false;

  constructor(private themeService: ThemeService) {}

  ngOnInit() {
    this.themeService.isDarkMode$.subscribe(isDark => {
      this.isDark = isDark;
    });
  }

  toggle() {
    this.themeService.toggleTheme();
  }
}
