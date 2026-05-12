import { Component, OnInit } from '@angular/core';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-language-selector',
  template: `
    <div class="language-selector">
      <select [ngModel]="currentLang" (ngModelChange)="changeLang($event)" class="lang-select">
        <option value="pt">PT</option>
        <option value="en">EN</option>
        <option value="fr">FR</option>
      </select>
    </div>
  `,
  styles: [`
    .lang-select {
      background-color: var(--bg-card);
      border: 1px solid var(--border);
      color: var(--text-primary);
      padding: 0.25rem 0.5rem;
      border-radius: var(--radius-md);
      font-size: 0.875rem;
      cursor: pointer;
      outline: none;
    }
    .lang-select:focus {
      border-color: var(--accent);
    }
  `]
})
export class LanguageSelectorComponent implements OnInit {
  currentLang: string = 'pt';

  constructor(private i18nService: I18nService) {}

  ngOnInit() {
    this.i18nService.currentLang$.subscribe(lang => {
      this.currentLang = lang;
    });
  }

  changeLang(lang: string) {
    this.i18nService.setLanguage(lang);
  }
}
