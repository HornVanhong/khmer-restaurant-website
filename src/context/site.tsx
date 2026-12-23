'use client';
import { usePathname } from 'next/navigation';
import { titleForPath } from '@/i18n/copy';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Locale = 'en' | 'km';
export type CartOptions = { spice?: string; rice?: boolean; sauce?: boolean; note?: string };
export type CartLine = { id: string; slug: string; quantity: number; options: CartOptions };
type SiteContextValue = { currency: 'USD'|'KHR'; setCurrency:(currency:'USD'|'KHR')=>void; locale: Locale; setLocale: (locale: Locale) => void; cart: CartLine[]; add: (slug: string, options?: CartOptions) => void; qty: (id: string, quantity: number) => void };
const SiteContext = createContext<SiteContextValue | null>(null);
const STORAGE_KEY = 'kt-cart';

export function SiteProvider({ children }: { children: ReactNode }) {
  const pathname=usePathname();
  const [locale, setLocaleState] = useState<Locale>('en');
  const [cart, setCart] = useState<CartLine[]>([]);
  const [currency,setCurrency]=useState<'USD'|'KHR'>('USD');
  const [localeReady,setLocaleReady]=useState(false);
  useEffect(()=>{if(localeReady)document.title=titleForPath(locale,pathname)},[locale,pathname,localeReady]);
  // Browser storage is read after hydration to keep server and initial client markup identical.
  useEffect(() => {
    const savedLocale = localStorage.getItem('kt-locale');
    if (savedLocale === 'en' || savedLocale === 'km') { // Restore a user preference after hydration.
      document.documentElement.lang = savedLocale;
      setLocaleState(savedLocale);
    }
    setLocaleReady(true);
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      if (Array.isArray(saved)) { // Restore locally persisted demo cart.
        setCart(saved as CartLine[]);
      }
      else if (saved && typeof saved === 'object') {
        setCart(Object.entries(saved).map(([slug, quantity]) => ({ id: slug, slug, quantity: Number(quantity), options: {} })));
      }
    } catch { setCart([]); }
  }, []);
  const setLocale = useCallback((next: Locale) => { setLocaleState(next); document.documentElement.lang = next; localStorage.setItem('kt-locale', next); }, []);
  const qty = useCallback((id: string, quantity: number) => setCart(current => {
    const next = current.flatMap(line => line.id !== id ? [line] : quantity > 0 ? [{ ...line, quantity }] : []);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); return next;
  }), []);
  const add = useCallback((slug: string, options: CartOptions = {}) => {
    const id = `${slug}:${JSON.stringify(options)}`;
    setCart(current => {
      const found = current.find(line => line.id === id);
      const next = found ? current.map(line => line.id === id ? { ...line, quantity: line.quantity + 1 } : line) : [...current, { id, slug, quantity: 1, options }];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); return next;
    });
  }, []);
  const toggleCurrency = useCallback((next:'USD'|'KHR')=>setCurrency(next),[]);
  const value = useMemo(() => ({ locale, setLocale, cart, add, qty, currency, setCurrency:toggleCurrency }), [locale, setLocale, cart, add, qty, currency, toggleCurrency]);
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}
export function useSite() { const value = useContext(SiteContext); if (!value) throw new Error('useSite must be used within SiteProvider'); return value; }
