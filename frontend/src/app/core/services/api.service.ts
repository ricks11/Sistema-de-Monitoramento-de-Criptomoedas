import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly baseUrl = API_BASE_URL;

  constructor(private http: HttpClient) {}

  // Crypto
  getCryptos(): Observable<any> {
    return this.http.get(`${this.baseUrl}/crypto/list`);
  }

  getCrypto(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/crypto/${id}`);
  }

  // Portfolio
  getPortfolio(): Observable<any> {
    return this.http.get(`${this.baseUrl}/portfolio`);
  }

  addPortfolioItem(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/portfolio`, data);
  }

  // Favorites
  getFavorites(): Observable<any> {
    return this.http.get(`${this.baseUrl}/favorites`);
  }

  toggleFavorite(cryptoId: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/favorites`, { crypto_id: cryptoId });
  }

  // Alerts
  getAlerts(): Observable<any> {
    return this.http.get(`${this.baseUrl}/alerts`);
  }

  createAlert(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/alerts`, data);
  }

  // External API (CoinGecko)
  getExternalPrices(): Observable<any> {
    return this.http.get('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd&include_24hr_change=true');
  }

  // Export
  exportPortfolio(): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/portfolio/export`, { responseType: 'blob' });
  }
}
