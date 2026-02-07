/**
 * Currency formatting utilities for Venezuelan Bolivares and USD
 */

export function formatVES(amount: number): string {
  return new Intl.NumberFormat('es-VE', {
    style: 'currency',
    currency: 'VES',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatUSD(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function convertUSDtoVES(usd: number, exchangeRate: number): number {
  return usd * exchangeRate;
}

export function convertVEStoUSD(ves: number, exchangeRate: number): number {
  return ves / exchangeRate;
}

// Format for display (shows both currencies)
export function formatDualCurrency(usd: number, exchangeRate: number): string {
  const ves = convertUSDtoVES(usd, exchangeRate);
  return `${formatUSD(usd)} (${formatVES(ves)})`;
}

// Parse VES string to number (removes currency symbols and thousands separators)
export function parseVES(vesString: string): number {
  return parseFloat(vesString.replace(/[^0-9,.-]/g, '').replace(',', '.'));
}

// Parse USD string to number
export function parseUSD(usdString: string): number {
  return parseFloat(usdString.replace(/[^0-9,.-]/g, '').replace(',', '.'));
}

// Round to 2 decimals
export function roundToTwo(num: number): number {
  return Math.round((num + Number.EPSILON) * 100) / 100;
}
