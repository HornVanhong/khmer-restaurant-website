import { DEMO_KHR_PER_USD } from '@/data/site';
import type { Locale } from '@/context/site';

const khmerDigits = (value: string) => value.replace(/[0-9]/g, digit => String.fromCharCode(0x17e0 + Number(digit)));

/** Informational display only. Demo conversion is fixed at 4,100 KHR per USD. */
export function formatDemoPrice(
  priceCents: number,
  locale: Locale,
  currency: 'USD' | 'KHR',
): string {
  const usd = priceCents / 100;
  if (currency === 'USD') {
    const value = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(usd);
    return locale === 'km' ? khmerDigits(value) : value;
  }
  const riel = Math.round(usd * DEMO_KHR_PER_USD);
  const value = `${new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(riel)} ៛`;
  return locale === 'km' ? khmerDigits(value) : value;
}
