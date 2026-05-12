import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyFormat'
})
export class CurrencyFormatPipe implements PipeTransform {
  transform(value: number | string, currencySymbol: string = '€', decimalPlaces: number = 2): string {
    const num = typeof value === 'string' ? parseFloat(value) : value;
    if (isNaN(num)) return '---';
    
    return num.toLocaleString('pt-PT', {
      style: 'currency',
      currency: currencySymbol === '€' ? 'EUR' : 'USD', // Simplificação
      minimumFractionDigits: decimalPlaces,
      maximumFractionDigits: decimalPlaces
    });
  }
}
