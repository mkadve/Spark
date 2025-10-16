export function currencyToFlag(currency: string): string {
  switch (currency) {
    case 'INR':
      return '🇮🇳';
    case 'USD':
      return '🇺🇸';
    case 'EUR':
      return '🇪🇺';
    case 'GBP':
      return '🇬🇧';
    case 'BRL':
      return '🇧🇷';
    case 'MXN':
      return '🇲🇽';
    case 'IDR':
      return '🇮🇩';
    case 'NGN':
      return '🇳🇬';
    default:
      return '🌍';
  }
}
