export type CurrencyCode = 'USD' | 'EUR' | 'CLP';

export const currencies: Record<CurrencyCode, { locale: string, symbol: string, name: string }> = {
    USD: { locale: 'en-US', symbol: '$', name: 'Dólar (USD)' },
    EUR: { locale: 'de-DE', symbol: '€', name: 'Euro (EUR)' },
    CLP: { locale: 'es-CL', symbol: '$', name: 'Peso Chileno (CLP)' },
};

export function formatCurrency(amount: number, currency: CurrencyCode): string {
    return new Intl.NumberFormat(currencies[currency].locale, {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: currency === 'CLP' ? 0 : 2,
        maximumFractionDigits: currency === 'CLP' ? 0 : 2,
    }).format(amount);
}
