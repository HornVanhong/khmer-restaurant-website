'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Flame,
  Globe,
  Heart,
  Menu as MenuIcon,
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Star,
  Trash2,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Separator } from '@/components/ui/separator';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useSite } from '@/context/site';
import { dishes, nav, photo } from '@/data/site';
import { c, spiceLabel } from '@/i18n/copy';
import { formatDemoPrice } from '@/lib/currency';
import { cn } from '@/lib/utils';

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      className={cn('brand-mark', className)}
      viewBox="0 0 32 32"
      aria-hidden="true"
    >
      <path d="M16 2 22 10 30 16 22 22 16 30 10 22 2 16 10 10Z" />
      <circle cx="16" cy="16" r="3" />
    </svg>
  );
}

export function Header() {
  const { locale, setLocale, cart, qty, currency, setCurrency } = useSite();
  const [navOpen, setNavOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const count = cart.reduce((sum, line) => sum + line.quantity, 0);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 48);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    // App Router may apply its own scroll restoration after the first effect.
    // Reset after that paint as well so a new page never opens near the footer.
    setScrolled(false);
    const firstFrame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        setScrolled(false);
      });
    });
    return () => window.cancelAnimationFrame(firstFrame);
  }, [pathname]);

  const navLabels = [
    c(locale, 'navHome'),
    c(locale, 'navMenu'),
    c(locale, 'navAbout'),
    c(locale, 'navGallery'),
    c(locale, 'navContact'),
  ];

  const rows = cart
    .map((line) => ({ line, dish: dishes.find((d) => d.slug === line.slug) }))
    .filter((x): x is { line: (typeof cart)[number]; dish: (typeof dishes)[number] } => Boolean(x.dish));

  const subtotalCents = rows.reduce(
    (sum, x) =>
      sum +
      (x.dish.price +
        (x.line.options.rice ? 150 : 0) +
        (x.line.options.sauce ? 100 : 0)) *
        x.line.quantity,
    0
  );

  return (
    <header className={cn('header', scrolled && 'header-scrolled')}>
      <Link className="brand" href="/">
        <BrandMark />
        <span className="brand-wordmark">
          <span className="brand-title">
            KHMER <em className="not-italic font-normal text-[var(--accent-gold)]">TABLE</em>
          </span>
          <small className="brand-sub">
            {locale === 'km' ? 'ម្ហូបកម្ពុជា' : 'CAMBODIAN DINING'} · {c(locale, 'sampleTag')}
          </small>
        </span>
      </Link>

      <nav className="desktop-nav" aria-label="Main navigation">
        {nav.map(([, u], i) => (
          <Link
            key={u}
            href={u}
            aria-current={pathname === u ? 'page' : undefined}
            className={pathname === u ? 'active' : ''}
          >
            {navLabels[i]}
          </Link>
        ))}
      </nav>

      <div className="head-actions">
        <Button
          type="button"
          variant="outline"
          onClick={() => setLocale(locale === 'en' ? 'km' : 'en')}
          aria-label={c(locale, 'switchLanguage')}
          className="locale h-10 rounded-full border-[rgba(212,175,106,0.45)] bg-[rgba(10,25,18,0.34)] px-3.5 text-xs font-semibold text-[var(--text-inverse)] hover:bg-[rgba(212,175,106,0.18)] hover:text-[var(--text-inverse)]"
        >
          <Globe className="size-3.5 text-[var(--accent-gold)]" />
          <span>{locale === 'en' ? 'ខ្មែរ' : 'EN'}</span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              type="button"
              variant="outline"
              aria-label={c(locale, 'toggleCurrency')}
              className="currency-toggle currency-toggle-desktop h-10 rounded-full border-[rgba(212,175,106,0.45)] bg-[rgba(10,25,18,0.34)] px-3.5 text-xs font-semibold text-[var(--text-inverse)] hover:bg-[rgba(212,175,106,0.18)] hover:text-[var(--text-inverse)]"
            >
              <span>{currency} / {currency === 'USD' ? 'KHR' : 'USD'}</span>
              <ChevronDown className="size-3.5 opacity-80" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem onClick={() => setCurrency('USD')}>
              <Check className={cn('size-4', currency === 'USD' ? 'opacity-100' : 'opacity-0')} />
              <span>USD ($) · {c(locale, 'priceDemo')}</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setCurrency('KHR')}>
              <Check className={cn('size-4', currency === 'KHR' ? 'opacity-100' : 'opacity-0')} />
              <span>KHR (៛) · {c(locale, 'approxDemo')}</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Sheet open={bagOpen} onOpenChange={setBagOpen}>
          <SheetTrigger asChild>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label={`${c(locale, 'cartAria')}, ${count}`}
              className="bag relative size-10 rounded-full border-[rgba(212,175,106,0.45)] bg-[rgba(10,25,18,0.34)] text-[var(--text-inverse)] hover:bg-[rgba(212,175,106,0.18)] hover:text-[var(--text-inverse)]"
            >
              <ShoppingBag className="size-4.5" />
              <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent-gold)] px-1 text-[10px] font-bold text-[var(--bg-hero)] tabular-nums ring-2 ring-[#122E21]">
                {count}
              </span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full sm:max-w-[420px] bg-[var(--bg-canvas)] text-[var(--text-primary)]">
            <SheetHeader className="border-b border-[var(--border-subtle)] px-6 py-5">
              <SheetTitle className="font-heading text-2xl text-[var(--brand-walnut)]">
                {c(locale, 'cart')}
              </SheetTitle>
              <SheetDescription className="text-[var(--text-secondary)]">
                {c(locale, 'sampleItems')}
              </SheetDescription>
            </SheetHeader>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {!rows.length ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 py-12 text-center">
                  <ShoppingBag className="size-10 text-[var(--accent-gold-ink)] opacity-70" />
                  <p className="text-sm text-[var(--text-secondary)]">{c(locale, 'empty')}</p>
                  <Button asChild className="rounded-full px-6" onClick={() => setBagOpen(false)}>
                    <Link href="/menu">{c(locale, 'explore')}</Link>
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col divide-y divide-[var(--border-subtle)]">
                  {rows.map(({ line, dish }) => {
                    const unit =
                      dish.price +
                      (line.options.rice ? 150 : 0) +
                      (line.options.sauce ? 100 : 0);
                    return (
                      <div key={line.id} className="flex gap-3.5 py-4">
                        <img
                          src={photo(dish.image)}
                          alt={locale === 'km' ? dish.km : dish.name}
                          className="h-16 w-20 shrink-0 rounded-md object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className="truncate font-medium text-[var(--brand-walnut)]">
                              {locale === 'km' ? dish.km : dish.name}
                            </p>
                            <span className="shrink-0 text-sm font-semibold tabular-nums">
                              {formatDemoPrice(unit * line.quantity, locale, currency)}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                            {spiceLabel(locale, line.options.spice)}
                            {line.options.rice ? ` · ${c(locale, 'rice')}` : ''}
                            {line.options.sauce ? ` · ${c(locale, 'sauce')}` : ''}
                            {line.options.note ? ` · “${line.options.note}”` : ''}
                          </p>
                          <div className="mt-2.5 flex items-center gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              size="icon-sm"
                              aria-label={c(locale, 'decrease')}
                              className="size-8 rounded-full"
                              onClick={() => qty(line.id, line.quantity - 1)}
                            >
                              <Minus className="size-3.5" />
                            </Button>
                            <span className="w-6 text-center text-sm font-medium tabular-nums">
                              {line.quantity}
                            </span>
                            <Button
                              type="button"
                              variant="outline"
                              size="icon-sm"
                              aria-label={c(locale, 'increase')}
                              className="size-8 rounded-full"
                              onClick={() => qty(line.id, line.quantity + 1)}
                            >
                              <Plus className="size-3.5" />
                            </Button>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              aria-label={c(locale, 'cartRemove')}
                              className="ml-auto h-8 rounded-full px-2.5 text-xs text-[var(--text-secondary)] hover:text-[var(--status-danger-ink)]"
                              onClick={() => qty(line.id, 0)}
                            >
                              <Trash2 className="size-3.5" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {rows.length > 0 && (
              <SheetFooter className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-6 py-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--text-secondary)]">{c(locale, 'subtotal')}</span>
                  <span className="text-base font-semibold tabular-nums text-[var(--brand-walnut)]">
                    {formatDemoPrice(subtotalCents, locale, currency)}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  {c(locale, 'deliveryServer')}
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  <Button
                    asChild
                    variant="outline"
                    className="h-11 rounded-full"
                    onClick={() => setBagOpen(false)}
                  >
                    <Link href="/cart">{c(locale, 'viewBag')}</Link>
                  </Button>
                  <Button
                    asChild
                    className="h-11 rounded-full"
                    onClick={() => setBagOpen(false)}
                  >
                    <Link href="/checkout">{c(locale, 'proceed')}</Link>
                  </Button>
                </div>
              </SheetFooter>
            )}
          </SheetContent>
        </Sheet>

        <Button
          asChild
          className="reserve h-10 rounded-full bg-[var(--accent-gold)] px-5 text-xs font-semibold text-[var(--bg-hero)] hover:bg-[var(--accent-gold-hover)]"
        >
          <Link href="/reservations">
            <span>{c(locale, 'reserve')}</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </Button>

        <Sheet open={navOpen} onOpenChange={setNavOpen}>
          <SheetTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={c(locale, 'toggleNav')}
              className="lg:hidden size-10 rounded-full text-[var(--text-inverse)] hover:bg-[rgba(212,175,106,0.18)] hover:text-[var(--text-inverse)]"
            >
              <MenuIcon className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-full max-w-[320px] border-[rgba(185,154,82,0.28)] bg-[#122E21] text-[var(--text-inverse)]"
          >
            <SheetHeader className="px-6 pt-6 pb-3">
              <SheetTitle className="flex items-center gap-2.5 text-left text-inherit">
                <BrandMark />
                <span className="font-heading text-lg tracking-wider">KHMER TABLE</span>
              </SheetTitle>
              <SheetDescription className="text-[var(--text-inverse-muted)]">
                {c(locale, 'notice')}
              </SheetDescription>
            </SheetHeader>
            <Separator className="bg-[rgba(250,247,242,0.14)]" />
            <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile navigation">
              {nav.map(([, u], i) => (
                <Link
                  key={u}
                  href={u}
                  onClick={() => setNavOpen(false)}
                  className={cn(
                    'flex min-h-12 items-center rounded-full px-4 text-base font-medium transition-colors',
                    pathname === u
                      ? 'bg-[rgba(212,175,106,0.18)] text-[var(--accent-gold)]'
                      : 'text-[var(--text-inverse)] hover:bg-[rgba(250,247,242,0.08)]'
                  )}
                >
                  {navLabels[i]}
                </Link>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-3 px-6 pb-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => setCurrency(currency === 'USD' ? 'KHR' : 'USD')}
                className="h-11 justify-between rounded-full border-[rgba(212,175,106,0.45)] bg-[rgba(10,25,18,0.4)] px-4 text-xs font-semibold text-[var(--text-inverse)]"
              >
                <span>{locale === 'km' ? 'រូបិយប័ណ្ណ' : 'Currency'}</span>
                <span>{currency} / {currency === 'USD' ? 'KHR' : 'USD'}</span>
              </Button>
              <Button
                asChild
                onClick={() => setNavOpen(false)}
                className="h-11 rounded-full bg-[var(--accent-gold)] font-semibold text-[var(--bg-hero)] hover:bg-[var(--accent-gold-hover)]"
              >
                <Link href="/reservations">{c(locale, 'reserve')}</Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export function Footer() {
  const { locale } = useSite();
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Link className="brand" href="/">
            <BrandMark />
            <span className="brand-wordmark">
              <span className="brand-title text-[var(--text-inverse)]">
                KHMER <em className="not-italic font-normal text-[var(--accent-gold)]">TABLE</em>
              </span>
            </span>
          </Link>
          <p>
            {c(locale, 'footerTagline')}
            <br />
            {c(locale, 'footerBrandNote')}
          </p>
        </div>
        <div>
          <b>{c(locale, 'exploreFooter')}</b>
          {nav.slice(1).map(([, u], i) => (
            <Link href={u} key={u}>
              {[
                c(locale, 'navMenu'),
                c(locale, 'navAbout'),
                c(locale, 'navGallery'),
                c(locale, 'navContact'),
              ][i]}
            </Link>
          ))}
        </div>
        <div>
          <b>{c(locale, 'hours')}</b>
          <p>{c(locale, 'hoursPending')}</p>
          <p>{c(locale, 'footerPending')}</p>
        </div>
        <div>
          <b>{c(locale, 'contactLocation')}</b>
          <Link href="/contact">{c(locale, 'contactTeam')}</Link>
          <Link href="/admin">{c(locale, 'adminPreviewLink')}</Link>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>{c(locale, 'footerCopyright')}</span>
        <span>{c(locale, 'staticPreview')}</span>
      </div>
    </footer>
  );
}

const BACKDROP_IMAGES = [
  '/images/ingredients-kroeung.jpg',
  '/images/story-dining-room.jpg',
  '/images/hero-khmer-dining.jpg',
] as const;

function routeBackdropIndex(pathname: string): number {
  if (pathname.startsWith('/menu') || pathname.startsWith('/cart') || pathname.startsWith('/checkout')) {
    return 2;
  }
  if (pathname.startsWith('/about') || pathname.startsWith('/gallery') || pathname.startsWith('/reservations') || pathname.startsWith('/contact')) {
    return 1;
  }
  return 0;
}

export function SiteBackdrop() {
  const pathname = usePathname();
  const [index, setIndex] = useState(() => routeBackdropIndex(pathname));

  useEffect(() => {
    setIndex(routeBackdropIndex(pathname));
  }, [pathname]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % BACKDROP_IMAGES.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="site-backdrop" aria-hidden="true">
      {BACKDROP_IMAGES.map((src, i) => (
        <div
          key={src}
          className={cn('site-backdrop-slide', i === index && 'is-active')}
          style={{ backgroundImage: `url('${src}')` }}
        />
      ))}
      <div className="site-backdrop-veil" />
    </div>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const { locale } = useSite();
  return (
    <>
      <SiteBackdrop />
      <a className="skip-link" href="#main-content">
        {c(locale, 'skip')}
      </a>
      <Header />
      <div id="main-content" className="main-content">
        {children}
      </div>
      <Footer />
    </>
  );
}

export function Notice() {
  const { locale } = useSite();
  return (
    <div className="border-b border-[var(--border-subtle)] bg-[var(--status-info-bg)] px-4 py-2 text-center text-xs text-[var(--status-info-ink)]">
      {c(locale, 'notice')}
    </div>
  );
}

export function DishCard({ dish }: { dish: (typeof dishes)[number] }) {
  const { locale, add, qty, cart, currency } = useSite();
  const [favorited, setFavorited] = useState(false);
  const itemCount = cart
    .filter((line) => line.slug === dish.slug)
    .reduce((sum, line) => sum + line.quantity, 0);
  const primaryTitle = locale === 'en' ? dish.name : dish.km;
  const secondaryTitle = locale === 'en' ? dish.km : dish.name;
  const isRecommended = dish.tag === 'Recommended';

  return (
    <Card className="dish gap-0 overflow-hidden rounded-2xl border-[var(--border-subtle)] bg-[var(--bg-surface)] py-0 shadow-[0_8px_28px_rgba(23,61,43,0.06)]">
      <div className="relative">
        <Link href={`/menu/${dish.slug}`} className="dish-image">
          <img
            src={dish.image}
            alt={primaryTitle}
            className={dish.available === false ? 'opacity-65' : undefined}
          />
          {dish.tag && (
            <Badge
              className={cn(
                'absolute top-3.5 left-3.5 gap-1 rounded-full px-3 py-1 text-[11px] font-semibold shadow-xs',
                isRecommended
                  ? 'bg-[#F5E7C4] text-[#6B5016]'
                  : 'bg-[#DFEFE4] text-[#173D2B]'
              )}
            >
              {isRecommended ? (
                <Star className="size-3 fill-current" />
              ) : (
                <Flame className="size-3 fill-current" />
              )}
              <span>
                {locale === 'km'
                  ? isRecommended
                    ? c(locale, 'recommended')
                    : c(locale, 'popular')
                  : dish.tag}
              </span>
            </Badge>
          )}
          {dish.available === false && (
            <Badge
              variant="secondary"
              className="absolute bottom-3 left-3.5 rounded-full bg-[var(--bg-surface)]/95 px-3 py-1 text-[11px] font-semibold text-[var(--text-primary)] shadow-xs"
            >
              {c(locale, 'unavailable')}
            </Badge>
          )}
        </Link>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-pressed={favorited}
          aria-label={`${c(locale, 'toggleFavorite')} ${primaryTitle}`}
          onClick={() => setFavorited((prev) => !prev)}
          className={cn(
            'absolute top-3 right-3 size-9 rounded-full border border-white/30 backdrop-blur-xs transition-colors',
            favorited
              ? 'bg-[var(--brand-forest)] text-[var(--accent-gold)] hover:bg-[var(--brand-forest-hover)] hover:text-[var(--accent-gold)]'
              : 'bg-black/35 text-white hover:bg-black/55 hover:text-white'
          )}
        >
          <Heart className={cn('size-4', favorited && 'fill-current')} />
        </Button>
      </div>

      <CardContent className="flex flex-1 flex-col p-5">
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <Link href={`/menu/${dish.slug}`}>
              <h3 className="text-[22px] leading-snug text-[var(--brand-walnut)]">
                {primaryTitle}
              </h3>
            </Link>
            <p
              lang={locale === 'en' ? 'km' : 'en'}
              className="mt-0.5 text-xs text-[var(--text-tertiary)]"
            >
              {secondaryTitle}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <div className="text-sm font-semibold tabular-nums text-[var(--brand-forest)]">
              {currency === 'KHR'
                ? `≈ ${formatDemoPrice(dish.price, locale, currency)}`
                : formatDemoPrice(dish.price, locale, currency)}
            </div>
            <div className="text-[10px] text-[var(--text-tertiary)]">
              {currency === 'USD' ? c(locale, 'priceDemo') : c(locale, 'approxDemo')}
            </div>
          </div>
        </div>

        <p className="mt-3 mb-4 line-clamp-2 pb-0.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {locale === 'en' ? dish.description : dish.kmDescription}
        </p>

        <div className="mt-auto flex items-center justify-end gap-2 pt-1">
          {itemCount > 0 ? (
            <div className="flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={`${c(locale, 'removeOne')} ${primaryTitle}`}
                className="size-8 rounded-full text-[var(--brand-forest)] hover:bg-[var(--brand-forest)] hover:text-[var(--text-inverse)]"
                onClick={() => {
                  const line = cart.find((item) => item.slug === dish.slug);
                  if (line) qty(line.id, line.quantity - 1);
                }}
              >
                <Minus className="size-3.5" />
              </Button>
              <span className="min-w-5 text-center text-sm font-semibold tabular-nums">
                {itemCount}
              </span>
              <Button
                type="button"
                size="icon"
                disabled={dish.available === false}
                aria-label={`${c(locale, 'add')} ${primaryTitle}`}
                onClick={() => add(dish.slug)}
                className="size-8 rounded-full bg-[var(--brand-forest)] text-[var(--text-inverse)] hover:bg-[var(--brand-forest-hover)]"
              >
                <Plus className="size-3.5" />
              </Button>
            </div>
          ) : (
            <Button
              type="button"
              disabled={dish.available === false}
              aria-label={
                dish.available === false
                  ? `${primaryTitle} · ${c(locale, 'unavailable')}`
                  : `${c(locale, 'add')} ${primaryTitle}`
              }
              onClick={() => add(dish.slug)}
              className={cn(
                'h-10 rounded-full px-3.5 text-xs font-semibold transition-transform active:scale-95',
                dish.available === false
                  ? 'bg-[var(--bg-surface-muted)] text-[var(--text-tertiary)]'
                  : 'bg-[var(--brand-forest)] text-[var(--text-inverse)] shadow-xs hover:bg-[var(--brand-forest-hover)]'
              )}
            >
              {dish.available === false ? (
                <span>{c(locale, 'unavailable')}</span>
              ) : (
                <>
                  <ShoppingCart className="size-4" />
                  <span className="sr-only">{c(locale, 'add')}</span>
                </>
              )}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
