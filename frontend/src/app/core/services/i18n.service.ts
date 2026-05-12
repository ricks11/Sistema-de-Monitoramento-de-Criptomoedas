import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class I18nService {
  private currentLang = new BehaviorSubject<string>('pt');
  currentLang$ = this.currentLang.asObservable();
  
  private translations = new BehaviorSubject<any>({});
  translations$ = this.translations.asObservable();

  constructor(private http: HttpClient) {
    const savedLang = localStorage.getItem('lang') || 'pt';
    this.setLanguage(savedLang);
  }

  setLanguage(lang: string) {
    this.currentLang.next(lang);
    localStorage.setItem('lang', lang);
    this.loadTranslations(lang);
  }

  private loadTranslations(lang: string) {
    this.http.get(`./assets/i18n/${lang}.json`).subscribe({
      next: (data) => this.translations.next(data),
      error: (err) => console.error('Erro ao carregar traduções', err)
    });
  }

  translate(key: string): Observable<string> {
    return this.translations$.pipe(
      map(t => {
        const keys = key.split('.');
        let result = t;
        for (const k of keys) {
          if (result && result[k]) {
            result = result[k];
          } else {
            return key; // Fallback para a chave se não encontrar
          }
        }
        return result;
      })
    );
  }
}
