'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Coffee,
  Flower2,
  Globe,
  Home as HomeIcon,
  Info,
  Leaf,
  MapPin,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  Search,
  Send,
  ShoppingBag,
  Soup,
  Sparkles,
  Star,
  Tag,
  Trash2,
  User,
  Users,
  Utensils,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { BrandMark, DishCard } from '@/components/shell';
import { StatusPill } from '@/components/status-pill';
import { useSite } from '@/context/site';
import {
  categories,
  DELIVERY_FEE_CENTS,
  dishes,
  FREE_DELIVERY_THRESHOLD_CENTS,
  photo,
} from '@/data/site';
import {
  c,
  categoryLabel,
  reservationTimeLabel,
  spiceLabel,
} from '@/i18n/copy';
import { formatDemoPrice } from '@/lib/currency';
import { cn } from '@/lib/utils';

const addonText = (
  locale: 'en' | 'km',
  currency: 'USD' | 'KHR',
  key: 'rice' | 'sauce'
) => `${c(locale, key)} · +${formatDemoPrice(key === 'rice' ? 150 : 100, locale, currency)}`;

export function Home() {
  const { locale } = useSite();
  return (
    <main className="home-page">
      <section
        className="hero-cinematic"
        onPointerMove={(event) => {
          const bounds = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty(
            '--spot-x',
            `${event.clientX - bounds.left}px`
          );
          event.currentTarget.style.setProperty(
            '--spot-y',
            `${event.clientY - bounds.top}px`
          );
        }}
      >
        <div className="hero-cinematic-photo" aria-hidden="true" />
        <div className="hero-cinematic-scrim" aria-hidden="true" />
        <div className="hero-content wrap">
          <div className="hero-copy">
            <div className="hero-eyebrow" lang={locale}>
              <span />
              {c(locale, 'authenticEyebrow')}
              <span />
            </div>
            <h1>
              <span lang={locale}>{locale === 'en' ? 'Khmer' : 'ខ្មែរ'}</span>
              <em lang={locale}>{locale === 'en' ? 'Table' : 'ថេប៊ល'}</em>
            </h1>
            <p className="hero-tagline" lang={locale}>
              {c(locale, 'homeTagline')}
            </p>
            <p className="hero-lead">
              {c(locale, 'story')} {c(locale, 'homeIntro')}
            </p>
            <div className="hero-actions">
              <Button
                asChild
                className="h-12 rounded-full bg-[var(--accent-gold)] px-7 text-sm font-semibold text-[var(--bg-hero)] hover:bg-[var(--accent-gold-hover)]"
              >
                <Link href="/menu">
                  {c(locale, 'explore')}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-12 rounded-full border-[rgba(185,154,82,0.62)] bg-[rgba(23,61,43,0.72)] px-7 text-sm font-semibold text-[var(--text-inverse)] hover:border-[var(--accent-gold)] hover:bg-[rgba(185,154,82,0.16)] hover:text-[var(--text-inverse)]"
              >
                <Link href="/reservations">{c(locale, 'reserve')}</Link>
              </Button>
            </div>
          </div>
        </div>
        <a className="scroll-cue" href="#signatures">
          <span className="scroll-mouse" aria-hidden="true" />
          <span>{c(locale, 'scrollDown')}</span>
        </a>
        <svg
          className="hero-wave"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 42C270 110 480 104 710 76c250-31 439-84 730-39v83H0Z" />
        </svg>
      </section>

      <section id="signatures" className="section signatures-section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">{c(locale, 'curated')}</span>
              <h2 className="mt-2">{c(locale, 'signatures')}</h2>
              <Badge
                variant="outline"
                className="mt-3 h-auto rounded-full border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1 text-xs font-normal text-[var(--text-secondary)]"
              >
                {c(locale, 'samplePricing')}
              </Badge>
            </div>
            <Link
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-forest)] hover:text-[var(--accent-gold-ink)]"
              href="/menu"
            >
              {c(locale, 'viewMenu')}
            </Link>
          </div>
          <div className="grid3">
            {dishes.slice(0, 3).map((d) => (
              <DishCard dish={d} key={d.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="wrap story-grid">
          <img
            src={photo('/images/story-dining-room.jpg')}
            alt={c(locale, 'sampleDiningAlt')}
          />
          <div>
            <span className="eyebrow">{c(locale, 'pointOfView')}</span>
            <h2 className="mt-2 mb-4">{c(locale, 'hospitality')}</h2>
            <p className="text-[var(--text-secondary)]">{c(locale, 'storyText')}</p>
            <blockquote className="story-quote">
              {c(locale, 'sampleBrandLine')}
              <small>— {c(locale, 'sampleBrandLabel')}</small>
            </blockquote>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-full border-[var(--border-strong)] px-6 font-semibold text-[var(--brand-forest)] hover:bg-[var(--bg-surface)]"
            >
              <Link href="/about">{c(locale, 'readStory')}</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <span className="eyebrow">{c(locale, 'consideredKitchen')}</span>
          <h2 className="mt-2">{c(locale, 'craftSeasons')}</h2>
          <div className="pillars">
            {[
              [c(locale, 'freshKroeung'), c(locale, 'freshKroeungText')],
              [c(locale, 'broth'), c(locale, 'brothText')],
              [c(locale, 'mekong'), c(locale, 'mekongText')],
            ].map(([title, body]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>{c(locale, 'gallery')}</h2>
            <Link
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-forest)] hover:text-[var(--accent-gold-ink)]"
              href="/gallery"
            >
              {c(locale, 'exploreGallery')}
            </Link>
          </div>
          <div className="home-gallery">
            {[
              '/images/story-dining-room.jpg',
              '/images/dish-fish-amok.jpg',
              '/images/dish-beef-lok-lak.jpg',
              '/images/ingredients-kroeung.jpg',
            ].map((x, i) => (
              <Link href="/gallery" key={x}>
                <img src={photo(x)} alt={c(locale, 'homeGalleryAlt')} />
                <span>
                  {c(
                    locale,
                    i === 0
                      ? 'galleryDining'
                      : i === 3
                        ? 'galleryCraft'
                        : 'galleryCuisine'
                  )}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="wrap story-grid">
          <div>
            <span className="eyebrow">{c(locale, 'sampleLocation')}</span>
            <h2 className="mt-2 mb-3">{c(locale, 'locationTitle')}</h2>
            <p className="mb-6 text-[var(--text-secondary)]">
              {c(locale, 'placeholderLocation')}
            </p>
            <Button asChild className="h-11 rounded-full px-6 font-semibold">
              <Link href="/contact">{c(locale, 'contactLocation')}</Link>
            </Button>
          </div>
          <Card className="border-t-2 border-t-[var(--accent-gold-line)] bg-[var(--bg-surface-muted)] shadow-none">
            <CardHeader>
              <CardTitle className="font-heading text-2xl text-[var(--brand-walnut)]">
                {c(locale, 'hours')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-[var(--text-secondary)]">
                {c(locale, 'hoursPending')}
              </p>
              <Link
                href="/reservations"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-forest)] hover:text-[var(--accent-gold-ink)]"
              >
                {c(locale, 'homeBookTable')}
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}

export function MenuPage() {
  const { locale } = useSite();
  const [cat, setCat] = useState('All');
  const [search, setSearch] = useState('');
  const [available, setAvailable] = useState(false);

  const results = useMemo(
    () =>
      dishes.filter(
        (d) =>
          (cat === 'All' || d.category === cat) &&
          (!available || d.available !== false) &&
          `${d.name} ${d.km} ${d.description} ${d.kmDescription}`
            .toLowerCase()
            .includes(search.toLowerCase())
      ),
    [cat, search, available]
  );

  const categoryLabels = [
    c(locale, 'categoryAll'),
    c(locale, 'categoryMain'),
    c(locale, 'categoryCurry'),
    c(locale, 'categoryNoodles'),
    c(locale, 'categoryStarters'),
    c(locale, 'categoryDessert'),
  ];

  const categoryIcons = [
    UtensilsCrossed,
    Star,
    Soup,
    Utensils,
    Leaf,
    Coffee,
  ];

  return (
    <main>
      <section className="menu-hero">
        <div className="menu-hero-photo" aria-hidden="true" />
        <div className="menu-hero-scrim" aria-hidden="true" />
        <div className="wrap relative">
          <div className="max-w-xl">
            <span className="eyebrow">{c(locale, 'menuEyebrow')}</span>
            <h1 className="mt-2.5 text-[42px] leading-tight sm:text-[52px]">
              {c(locale, 'menu')}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {c(locale, 'menuDisclaimer')}
            </p>
            <div className="relative mt-6 max-w-md">
              <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
              <Input
                className="search h-12 rounded-full border-[var(--border-subtle)] bg-[var(--bg-surface)] pr-11 pl-11 shadow-[0_8px_24px_rgba(23,61,43,0.07)]"
                aria-label={c(locale, 'searchAria')}
                placeholder={c(locale, 'searchPlaceholder')}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="clear-search absolute top-1 right-1 size-10 rounded-full text-[var(--text-secondary)]"
                  onClick={() => setSearch('')}
                  aria-label={c(locale, 'clearSearch')}
                >
                  <X className="size-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="filters">
        <div className="wrap flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-nowrap items-center gap-2.5 overflow-x-auto pb-1 lg:pb-0"
            role="tablist"
            aria-label={c(locale, 'menu')}
          >
            {categories.map((key, i) => {
              const Icon = categoryIcons[i] ?? UtensilsCrossed;
              const isActive = cat === key;
              return (
                <Button
                  key={key}
                  type="button"
                  variant={isActive ? 'default' : 'outline'}
                  onClick={() => setCat(key)}
                  className={cn(
                    'chip h-11 shrink-0 rounded-full px-4 text-xs font-semibold transition-all',
                    isActive
                      ? 'active bg-[var(--brand-forest)] text-[var(--text-inverse)] shadow-xs hover:bg-[var(--brand-forest-hover)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] shadow-2xs hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-muted)]'
                  )}
                >
                  <Icon className="size-3.5" />
                  <span>{categoryLabels[i]}</span>
                </Button>
              );
            })}
          </div>

          <div className="flex w-fit shrink-0 items-center gap-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 shadow-2xs">
            <Switch
              id="available-only"
              checked={available}
              onCheckedChange={setAvailable}
            />
            <Label
              htmlFor="available-only"
              className="cursor-pointer text-xs font-medium text-[var(--text-secondary)]"
            >
              {c(locale, 'available')}
            </Label>
          </div>
        </div>
      </section>

      <section className="wrap pt-8 pb-16">
        {results.length ? (
          <div className="grid3">
            {results.map((d) => (
              <DishCard dish={d} key={d.slug} />
            ))}
          </div>
        ) : (
          <Card className="empty border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] py-14 text-center shadow-none">
            <CardContent className="space-y-3">
              <h2 className="text-2xl">{c(locale, 'noResults')}</h2>
              <p className="text-sm text-[var(--text-secondary)]">
                {c(locale, 'noResultsHint')}
              </p>
              <Button
                type="button"
                variant="outline"
                className="mt-2 h-11 rounded-full border-[var(--border-strong)] px-6"
                onClick={() => {
                  setSearch('');
                  setCat('All');
                  setAvailable(false);
                }}
              >
                {c(locale, 'reset')}
              </Button>
            </CardContent>
          </Card>
        )}
      </section>
    </main>
  );
}

export function Detail({ slug }: { slug: string }) {
  const d = dishes.find((x) => x.slug === slug);
  const { locale, add, currency } = useSite();
  const [qty, setQty] = useState(1);
  const [rice, setRice] = useState(false);
  const [sauce, setSauce] = useState(false);
  const [spice, setSpice] = useState('medium');
  const [note, setNote] = useState('');

  if (!d) {
    return (
      <main className="wrap py-16">
        <h1>{c(locale, 'noDish')}</h1>
        <Button asChild className="mt-4 rounded-full">
          <Link href="/menu">{c(locale, 'backMenu')}</Link>
        </Button>
      </main>
    );
  }

  const price = d.price + (rice ? 150 : 0) + (sauce ? 100 : 0);
  const primaryName = locale === 'en' ? d.name : d.km;
  const secondaryName = locale === 'en' ? d.km : d.name;

  return (
    <>
      <main className="wrap py-8">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-[var(--text-secondary)]">
          <Link href="/menu" className="hover:text-[var(--brand-forest)] hover:underline">
            {c(locale, 'breadcrumbMenu')}
          </Link>
          <span className="mx-2">/</span>
          <span>{categoryLabel(locale, d.category)}</span>
          <span className="mx-2">/</span>
          <span className="font-medium text-[var(--brand-walnut)]">{primaryName}</span>
        </nav>

        <div className="detail-grid">
          <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-sm)]">
            <img
              src={photo(d.image)}
              alt={primaryName}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <StatusPill tone="gold">
                  {d.tag
                    ? locale === 'km'
                      ? d.tag === 'Recommended'
                        ? c(locale, 'recommended')
                        : c(locale, 'popular')
                      : d.tag
                    : c(locale, 'sampleDish')}
                </StatusPill>
                {d.available === false && (
                  <StatusPill tone="danger">{c(locale, 'unavailable')}</StatusPill>
                )}
              </div>
              <h1 className="mt-3">{primaryName}</h1>
              <p
                lang={locale === 'en' ? 'km' : 'en'}
                className="mt-1 text-base text-[var(--text-tertiary)]"
              >
                {secondaryName}
              </p>
            </div>

            <div className="detail-price text-xl font-semibold tabular-nums text-[var(--brand-walnut)]">
              {currency === 'KHR'
                ? `≈ ${formatDemoPrice(price, locale, currency)}`
                : formatDemoPrice(price, locale, currency)}{' '}
              <span className="text-sm font-normal text-[var(--text-secondary)]">
                · {c(locale, currency === 'USD' ? 'priceDemo' : 'approxDemo')}
              </span>
            </div>

            <p className="text-[var(--text-secondary)]">
              {locale === 'en' ? d.description : d.kmDescription}
            </p>

            <Card className="border-l-2 border-l-[var(--accent-gold-line)] bg-[var(--bg-surface-muted)] py-4 shadow-none">
              <CardContent className="space-y-1 px-5 py-0">
                <p className="text-sm font-semibold text-[var(--brand-walnut)]">
                  {c(locale, 'dietary')}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {c(locale, 'dietaryPending')}
                </p>
              </CardContent>
            </Card>

            <div className="space-y-2.5">
              <Label className="text-sm font-semibold text-[var(--brand-walnut)]">
                {c(locale, 'spice')}
              </Label>
              <RadioGroup
                value={spice}
                onValueChange={setSpice}
                className="flex flex-wrap gap-2.5"
              >
                {[
                  ['mild', c(locale, 'mild')],
                  ['medium', c(locale, 'medium')],
                  ['authentic', c(locale, 'authentic')],
                ].map(([value, label]) => (
                  <Label
                    key={value}
                    htmlFor={`spice-${value}`}
                    className={cn(
                      'flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors',
                      spice === value
                        ? 'border-[var(--brand-forest)] bg-[var(--brand-forest-soft)] font-semibold text-[var(--brand-forest)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                    )}
                  >
                    <RadioGroupItem id={`spice-${value}`} value={value} />
                    <span>{label}</span>
                  </Label>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-2.5">
              <Label
                htmlFor="addon-rice"
                className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm"
              >
                <Checkbox
                  id="addon-rice"
                  checked={rice}
                  onCheckedChange={(v) => setRice(v === true)}
                />
                <span>{addonText(locale, currency, 'rice')}</span>
              </Label>

              <Label
                htmlFor="addon-sauce"
                className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm"
              >
                <Checkbox
                  id="addon-sauce"
                  checked={sauce}
                  onCheckedChange={(v) => setSauce(v === true)}
                />
                <span>{addonText(locale, currency, 'sauce')}</span>
              </Label>
            </div>

            <div className="space-y-2">
              <Label htmlFor="kitchen-note" className="text-sm font-semibold">
                {c(locale, 'kitchenNote')}
              </Label>
              <Input
                id="kitchen-note"
                className="search h-12 rounded-lg border-[var(--border-strong)] bg-[var(--bg-surface)]"
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder={c(locale, 'optionalNote')}
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="quantity flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={c(locale, 'decrease')}
                  className="size-10 rounded-full"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                >
                  <Minus className="size-4" />
                </Button>
                <span className="min-w-7 text-center text-sm font-semibold tabular-nums">
                  {qty}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={c(locale, 'increase')}
                  className="size-10 rounded-full"
                  onClick={() => setQty(qty + 1)}
                >
                  <Plus className="size-4" />
                </Button>
              </div>

              <Button
                type="button"
                disabled={d.available === false}
                className="h-12 flex-1 rounded-full px-7 text-sm font-semibold"
                onClick={() => {
                  for (let i = 0; i < qty; i++) {
                    add(d.slug, { spice, rice, sauce, note });
                  }
                }}
              >
                {d.available === false
                  ? c(locale, 'currentlyUnavailable')
                  : c(locale, 'addCart')}
              </Button>
            </div>
          </div>
        </div>

        <section className="pt-14 pb-16">
          <Separator className="mb-8" />
          <h2 className="mb-6">{c(locale, 'relatedDishes')}</h2>
          <div className="grid3">
            {dishes
              .filter((item) => item.slug !== d.slug)
              .slice(0, 3)
              .map((item) => (
                <DishCard key={item.slug} dish={item} />
              ))}
          </div>
        </section>
      </main>
    </>
  );
}

function Reveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn('reveal', visible && 'reveal-visible', className)}
    >
      {children}
    </div>
  );
}

function KhmerWatermark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className={cn('khmer-watermark fill-none stroke-current', className)}
    >
      <circle cx="100" cy="100" r="88" strokeWidth="1.2" strokeDasharray="4 6" />
      <path d="M100 18 128 72 182 100 128 128 100 182 72 128 18 100 72 72Z" strokeWidth="1.4" />
      <path d="M100 42 120 80 158 100 120 120 100 158 80 120 42 100 80 80Z" strokeWidth="1.2" />
      <circle cx="100" cy="100" r="14" strokeWidth="1.4" />
    </svg>
  );
}

export function About() {
  const { locale } = useSite();
  const highlights = [
    {
      icon: Flower2,
      title: c(locale, 'highlightFlavors'),
      sub: c(locale, 'highlightFlavorsSub'),
    },
    {
      icon: Users,
      title: c(locale, 'highlightHospitality'),
      sub: c(locale, 'highlightHospitalitySub'),
    },
    {
      icon: Sparkles,
      title: c(locale, 'highlightModern'),
      sub: c(locale, 'highlightModernSub'),
    },
  ];

  return (
    <main className="about-page">
      {/* 1. Forest Green Full-Width Hero Banner */}
      <section className="about-hero">
        <div className="about-hero-photo" aria-hidden="true" />
        <div className="about-hero-scrim" aria-hidden="true" />
        <KhmerWatermark className="absolute -top-6 -left-10 size-64 text-[var(--accent-gold)] opacity-15" />

        <div className="wrap relative">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 inline-flex items-center gap-2 text-xs text-[rgba(250,247,240,0.8)]"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent-gold)]"
            >
              <HomeIcon className="size-3.5 text-[var(--accent-gold)]" />
              <span>{c(locale, 'navHome')}</span>
            </Link>
            <ChevronRight className="size-3.5 opacity-60" />
            <span className="font-medium text-[var(--text-inverse)]">
              {c(locale, 'navAbout')}
            </span>
          </nav>

          <div className="max-w-2xl">
            <h1 className="text-[42px] leading-[1.08] tracking-tight sm:text-[58px]">
              <span>{c(locale, 'aboutHeroPrefix')} </span>
              <span className="text-[var(--accent-gold)]">
                {c(locale, 'aboutHeroBrand')}
              </span>
            </h1>

            <div className="my-5 flex items-center gap-3">
              <span className="h-px w-12 bg-[var(--accent-gold)]/70" />
              <BrandMark className="size-6 stroke-[var(--accent-gold)]" />
              <span className="h-px w-12 bg-[var(--accent-gold)]/70" />
            </div>

            <p className="max-w-xl text-sm leading-relaxed text-[rgba(250,247,240,0.88)] sm:text-base">
              {c(locale, 'aboutHeroTagline')}
            </p>
          </div>
        </div>

        <svg
          className="about-hero-wave"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 32C360 66 860 50 1440 12v48H0Z"
            fill="#FBF6EC"
          />
          <path
            d="M0 32C360 66 860 50 1440 12"
            fill="none"
            stroke="#B99A52"
            strokeWidth="2.2"
          />
        </svg>
      </section>

      {/* 2. Our Story + 3. Brand Highlights */}
      <section className="relative overflow-hidden py-14 sm:py-20">
        <KhmerWatermark className="absolute -top-8 -right-10 size-72 text-[var(--accent-gold)] opacity-[0.07]" />
        <div className="wrap relative">
          <Reveal className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div className="group overflow-hidden rounded-2xl border-4 border-white bg-[var(--bg-surface)] shadow-[0_16px_42px_rgba(10,30,51,0.12)]">
              <Image
                src="/images/ingredients-kroeung.jpg"
                alt={c(locale, 'ingredientsAlt')}
                width={960}
                height={720}
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
              />
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.16em] text-[var(--accent-gold-ink)] uppercase">
                <span className="h-px w-8 bg-[var(--accent-gold-line)]" />
                <span>{c(locale, 'ourStoryLabel')}</span>
                <span className="h-px w-8 bg-[var(--accent-gold-line)]" />
              </div>

              <h2 className="text-[32px] leading-tight text-[var(--brand-walnut)] sm:text-[42px]">
                {locale === 'en' ? (
                  <>
                    Tradition, held with a{' '}
                    <em className="italic text-[var(--accent-gold-ink)]">lighter hand.</em>
                  </>
                ) : (
                  c(locale, 'traditionalTitle')
                )}
              </h2>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {c(locale, 'aboutIntro')}
              </p>

              {/* Brand Highlights Feature Cards */}
              <div className="grid grid-cols-1 gap-3.5 pt-2 sm:grid-cols-3">
                {highlights.map(({ icon: Icon, title, sub }) => (
                  <Card
                    key={title}
                    className="group border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 py-0 shadow-[0_4px_16px_rgba(23,61,43,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-gold)] hover:shadow-[0_12px_26px_rgba(23,61,43,0.1)]"
                  >
                    <CardContent className="flex flex-col items-center p-4 text-center">
                      <span className="mb-2.5 flex size-11 items-center justify-center rounded-full bg-[#F5EBD6] text-[#7A5F24] transition-transform duration-300 group-hover:scale-110">
                        <Icon className="size-5" />
                      </span>
                      <p className="text-sm font-semibold text-[var(--brand-walnut)]">
                        {title}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-tertiary)]">
                        {sub}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="pt-2">
                <Button
                  asChild
                  className="h-12 rounded-full bg-[var(--brand-forest)] px-7 text-sm font-semibold text-[var(--text-inverse)] shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-[var(--brand-forest-hover)]"
                >
                  <Link href="/menu">
                    <span>{c(locale, 'menu')}</span>
                    <ArrowRight className="size-4 text-[var(--accent-gold)]" />
                  </Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Craft, Space & Sample Chef Profile */}
      <section className="section muted">
        <div className="wrap">
          <Reveal className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div className="space-y-6">
              <div className="space-y-3">
                <span className="eyebrow">{c(locale, 'ingredientsEyebrow')}</span>
                <h2 className="text-[var(--brand-walnut)]">{c(locale, 'craftPlace')}</h2>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {c(locale, 'craftIngredients')}
                </p>
              </div>

              <Separator />

              <div className="space-y-3">
                <h3 className="text-2xl text-[var(--brand-walnut)]">{c(locale, 'roomGather')}</h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {c(locale, 'roomText')}
                </p>
              </div>
            </div>

            <div className="group overflow-hidden rounded-2xl border-4 border-white bg-[var(--bg-surface)] shadow-[0_16px_42px_rgba(10,30,51,0.1)]">
              <Image
                src="/images/story-dining-room.jpg"
                alt={c(locale, 'sampleDiningAlt')}
                width={900}
                height={1125}
                sizes="(max-width: 1023px) 100vw, 46vw"
                className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Contained Editorial CTA Card (separated cleanly from Footer on warm ivory) */}
      <section className="py-14 sm:py-16">
        <div className="wrap">
          <Reveal className="about-closing relative overflow-hidden rounded-2xl border border-[rgba(212,175,106,0.28)] bg-[var(--brand-forest)] px-7 py-10 text-[var(--text-inverse)] shadow-[0_18px_42px_rgba(23,61,43,0.14)] sm:px-12 sm:py-12">
            <KhmerWatermark className="absolute -right-8 -bottom-10 size-56 text-[var(--accent-gold)] opacity-15" />
            <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl space-y-2">
                <span className="eyebrow text-[var(--accent-gold)]">
                  {c(locale, 'aboutConcept')}
                </span>
                <h2 className="text-[var(--text-inverse)]">{c(locale, 'comeTable')}</h2>
                <p className="text-sm text-[var(--text-inverse-muted)]">
                  {c(locale, 'notice')}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  asChild
                  className="h-12 rounded-full bg-[var(--accent-gold)] px-7 font-semibold text-[var(--brand-walnut)] transition-transform hover:-translate-y-0.5 hover:bg-[var(--accent-gold-hover)]"
                >
                  <Link href="/menu">
                    <span>{c(locale, 'explore')}</span>
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="ghost"
                  className="h-12 rounded-full border border-[rgba(212,175,106,0.55)] bg-[rgba(255,255,255,0.06)] px-7 font-semibold text-[var(--text-inverse)] transition-transform hover:-translate-y-0.5 hover:border-[var(--accent-gold)] hover:bg-[rgba(212,175,106,0.16)] hover:text-[var(--text-inverse)]"
                >
                  <Link href="/reservations">{c(locale, 'reserve')}</Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

export function Gallery() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<number | null>(null);
  const { locale } = useSite();

  const items = [
    ['/images/dish-fish-amok.jpg', 'Signature cuisine'],
    ['/images/story-dining-room.jpg', 'Dining room'],
    ['/images/dish-beef-lok-lak.jpg', 'Signature cuisine'],
    ['/images/ingredients-kroeung.jpg', 'Craft & ingredients'],
    ['/images/dish-khmer-red-curry.jpg', 'Signature cuisine'],
    ['/images/dish-sankhya-lapov.jpg', 'Craft & ingredients'],
  ].filter((x) => filter === 'All' || x[1] === filter);

  useEffect(() => {
    if (selected === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setSelected((i) => (i === null ? 0 : (i + 1) % items.length));
      } else if (e.key === 'ArrowLeft') {
        setSelected((i) =>
          i === null ? 0 : (i + items.length - 1) % items.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected, items.length]);

  const filterKeys = [
    'All',
    'Signature cuisine',
    'Dining room',
    'Craft & ingredients',
  ];
  const labels = [
    c(locale, 'categoryAll'),
    c(locale, 'galleryCuisine'),
    c(locale, 'galleryDining'),
    c(locale, 'galleryCraft'),
  ];

  const filterIcons = [UtensilsCrossed, Star, HomeIcon, Leaf];

  return (
    <>
      <main className="wrap">
        <div className="page-head">
          <span className="eyebrow">{c(locale, 'gallerySample')}</span>
          <h1 className="mt-2">{c(locale, 'galleryTitle')}</h1>
          <p className="mt-2 text-[var(--text-secondary)]">
            {c(locale, 'galleryIntro')}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pb-2">
          <div
            role="tablist"
            aria-label={c(locale, 'galleryTitle')}
            className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[rgba(185,154,82,0.28)] bg-[rgba(255,253,248,0.88)] p-1.5 shadow-[0_8px_24px_rgba(23,61,43,0.06)] backdrop-blur-md sm:rounded-full"
          >
            {labels.map((label, i) => {
              const key = filterKeys[i];
              const Icon = filterIcons[i] ?? UtensilsCrossed;
              const isActive = filter === key;
              return (
                <Button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  variant={isActive ? 'default' : 'ghost'}
                  className={cn(
                    'chip h-10 rounded-full px-4 text-xs font-semibold transition-all',
                    isActive
                      ? 'active bg-[var(--brand-forest)] text-[var(--text-inverse)] shadow-xs hover:bg-[var(--brand-forest-hover)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--brand-forest-soft)]/70 hover:text-[var(--brand-forest)]'
                  )}
                  onClick={() => {
                    setSelected(null);
                    setFilter(key);
                  }}
                >
                  <Icon className="size-3.5" />
                  <span>{label}</span>
                </Button>
              );
            })}
          </div>

          <Badge
            variant="outline"
            className="h-9 rounded-full border-[rgba(185,154,82,0.3)] bg-[rgba(255,253,248,0.82)] px-4 text-xs font-medium text-[var(--text-secondary)] backdrop-blur-sm"
          >
            {c(locale, 'galleryView')} · {items.length}
          </Badge>
        </div>

        <div className="gallery-grid pt-6 pb-16">
          {items.map(([im, cap], i) => (
            <button
              key={im}
              type="button"
              onClick={() => setSelected(i)}
              aria-label={`${c(locale, 'galleryView')} · ${categoryLabel(locale, cap)}`}
              className="group overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 text-left shadow-[0_8px_26px_rgba(23,61,43,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-gold)] hover:shadow-[0_14px_32px_rgba(23,61,43,0.12)]"
            >
              <div className="overflow-hidden">
                <img
                  src={im}
                  alt={`${categoryLabel(locale, cap)} · ${c(locale, 'galleryPhoto')}`}
                  className="rounded-none transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-4 py-3.5">
                <span className="text-sm font-medium text-[var(--brand-walnut)]">
                  {categoryLabel(locale, cap)}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-gold-ink)] opacity-80 transition-opacity group-hover:opacity-100">
                  <span>{c(locale, 'galleryView')}</span>
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          ))}
        </div>

        <Dialog
          open={selected !== null}
          onOpenChange={(open) => !open && setSelected(null)}
        >
          <DialogContent
            showCloseButton={false}
            className="max-w-5xl border-[var(--border-dark-soft)] bg-[#0E0C0AEF] p-4 text-[var(--text-inverse)] sm:max-w-5xl sm:p-6"
          >
            {selected !== null && items[selected] && (
              <>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <DialogTitle className="font-heading text-xl text-[var(--text-inverse)]">
                      {categoryLabel(locale, items[selected][1])}
                    </DialogTitle>
                    <DialogDescription className="text-xs text-[var(--text-inverse-muted)]">
                      {c(locale, 'galleryPhoto')} · {selected + 1} / {items.length}
                    </DialogDescription>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSelected(null)}
                    aria-label={c(locale, 'closeGallery')}
                    className="h-11 rounded-full border-[var(--border-dark-soft)] bg-transparent px-4 text-xs font-semibold text-[var(--text-inverse)] hover:bg-[rgba(250,247,242,0.12)] hover:text-[var(--text-inverse)]"
                  >
                    {c(locale, 'closeGallery')}
                    <X className="size-4" />
                  </Button>
                </div>

                <div className="relative flex items-center justify-center gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label={c(locale, 'previousImage')}
                    onClick={() =>
                      setSelected((selected + items.length - 1) % items.length)
                    }
                    className="size-11 shrink-0 rounded-full border-[var(--border-dark-soft)] bg-[rgba(14,12,10,0.65)] text-[var(--text-inverse)] hover:bg-[rgba(212,175,106,0.2)] hover:text-[var(--text-inverse)]"
                  >
                    <ArrowLeft className="size-4" />
                  </Button>

                  <img
                    src={items[selected][0]}
                    alt={`${categoryLabel(locale, items[selected][1])} · ${c(locale, 'galleryPhoto')}`}
                    className="max-h-[70vh] w-full rounded-md object-contain"
                  />

                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label={c(locale, 'nextImage')}
                    onClick={() => setSelected((selected + 1) % items.length)}
                    className="size-11 shrink-0 rounded-full border-[var(--border-dark-soft)] bg-[rgba(14,12,10,0.65)] text-[var(--text-inverse)] hover:bg-[rgba(212,175,106,0.2)] hover:text-[var(--text-inverse)]"
                  >
                    <ArrowRight className="size-4" />
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </>
  );
}

export function Reservation() {
  const { locale } = useSite();
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('2');
  const [seating, setSeating] = useState('main');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [review, setReview] = useState(false);
  const [done, setDone] = useState(false);

  const phoneValid = /^(0[0-9]{8,9}|\+855[0-9]{8,9})$/.test(phone);
  const start = () => {
    setDone(false);
    setReview(false);
    setError('');
  };

  const seatingLabel =
    seating === 'main'
      ? c(locale, 'mainHall')
      : seating === 'courtyard'
        ? c(locale, 'courtyard')
        : c(locale, 'noPreference');

  return (
    <>
      <main className="wrap pb-16">
        <div className="page-head">
          <span className="eyebrow">{c(locale, 'timezone')}</span>
          <h1 className="mt-2">{c(locale, 'reservationTitle')}</h1>
        </div>

        <Alert className="mb-6 border-[var(--border-subtle)] bg-[var(--status-warning-bg)] text-[var(--status-warning-ink)]">
          <Info className="size-4" />
          <AlertDescription className="text-[var(--status-warning-ink)]">
            {c(locale, 'reservationDemo')}
          </AlertDescription>
        </Alert>

        {done ? (
          <Card aria-live="polite" className="bg-[var(--bg-surface-muted)] shadow-none">
            <CardHeader>
              <StatusPill tone="warning">
                {c(locale, 'pendingLabel')} · {c(locale, 'statusDemo')}
              </StatusPill>
              <CardTitle className="mt-2 font-heading text-3xl">
                {c(locale, 'reservationSuccess')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-[var(--text-secondary)]">
                {c(locale, 'reservationNoSend')}
              </p>
              <dl className="grid grid-cols-1 gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-[var(--text-tertiary)]">{c(locale, 'date')}</dt>
                  <dd className="font-medium">{date}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--text-tertiary)]">{c(locale, 'time')}</dt>
                  <dd className="font-medium">{reservationTimeLabel(locale, time)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--text-tertiary)]">{c(locale, 'partySize')}</dt>
                  <dd className="font-medium">
                    {guests} {c(locale, 'guestsUnit')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--text-tertiary)]">{c(locale, 'seating')}</dt>
                  <dd className="font-medium">{seatingLabel}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--text-tertiary)]">{c(locale, 'fullName')}</dt>
                  <dd className="font-medium">{name}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--text-tertiary)]">{c(locale, 'phone')}</dt>
                  <dd className="font-medium">{phone}</dd>
                </div>
              </dl>
              <Button
                type="button"
                variant="outline"
                className="h-11 rounded-full border-[var(--border-strong)] px-6"
                onClick={start}
              >
                {c(locale, 'newRequest')}
              </Button>
            </CardContent>
          </Card>
        ) : review ? (
          <Card aria-live="polite" className="bg-[var(--bg-surface-muted)] shadow-none">
            <CardHeader>
              <CardTitle className="font-heading text-3xl">
                {c(locale, 'reservationReady')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p className="font-medium text-[var(--brand-walnut)]">
                {date} · {reservationTimeLabel(locale, time)} · {guests}{' '}
                {c(locale, 'guestsUnit')}
              </p>
              <p>{seatingLabel}</p>
              <p>
                {name} · {phone}
              </p>
              {note && <p className="italic">“{note}”</p>}
              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  type="button"
                  className="h-11 rounded-full px-6"
                  onClick={() => setDone(true)}
                >
                  {c(locale, 'reservationConfirm')}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="h-11 rounded-full border-[var(--border-strong)] px-6"
                  onClick={() => setReview(false)}
                >
                  {c(locale, 'editDetails')}
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="detail-grid">
            <Card className="border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-sm)]">
              <CardContent className="p-6">
                <form
                  className="space-y-5"
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!date || !time || !name.trim() || !phone) {
                      setError(c(locale, 'required'));
                      return;
                    }
                    if (!phoneValid) {
                      setError(c(locale, 'invalidPhone'));
                      return;
                    }
                    setError('');
                    setReview(true);
                  }}
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>{c(locale, 'partySize')}</Label>
                      <Select value={guests} onValueChange={setGuests}>
                        <SelectTrigger className="h-12 w-full bg-[var(--bg-surface)]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 12 }, (_, i) => {
                            const val = String(i + 1);
                            return (
                              <SelectItem value={val} key={val}>
                                {i + 1}
                                {i === 11 ? '+' : ''}
                              </SelectItem>
                            );
                          })}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="res-date">{c(locale, 'date')}</Label>
                      <Input
                        id="res-date"
                        type="date"
                        className="h-12 bg-[var(--bg-surface)]"
                        value={date}
                        min={new Date().toISOString().slice(0, 10)}
                        onChange={(e) => setDate(e.target.value)}
                      />
                    </div>
                  </div>

                  <fieldset className="space-y-2.5 border-0 p-0">
                    <legend className="text-sm font-medium text-[var(--text-primary)]">
                      {c(locale, 'time')} · {c(locale, 'reservationTimezone')}
                    </legend>
                    <div className="flex flex-wrap gap-2.5">
                      {['12:00', '18:30', '20:00'].map((slot, i) => (
                        <Button
                          type="button"
                          key={slot}
                          variant={time === slot ? 'default' : 'outline'}
                          aria-pressed={time === slot}
                          className={cn(
                            'h-11 rounded-full px-4 text-xs font-semibold',
                            time === slot
                              ? 'bg-[var(--brand-forest)] text-[var(--text-inverse)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                          )}
                          onClick={() => setTime(slot)}
                        >
                          {i === 0
                            ? c(locale, 'slotLunch')
                            : i === 1
                              ? c(locale, 'slotDinner1830')
                              : c(locale, 'slotDinner2000')}
                        </Button>
                      ))}
                    </div>
                  </fieldset>

                  <div className="space-y-2">
                    <Label>{c(locale, 'seating')}</Label>
                    <Select value={seating} onValueChange={setSeating}>
                      <SelectTrigger className="h-12 w-full bg-[var(--bg-surface)]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="main">
                          {c(locale, 'mainHall')}
                        </SelectItem>
                        <SelectItem value="courtyard">
                          {c(locale, 'courtyard')}
                        </SelectItem>
                        <SelectItem value="none">
                          {c(locale, 'noPreference')}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="res-name">{c(locale, 'fullName')}</Label>
                      <Input
                        id="res-name"
                        className="h-12 bg-[var(--bg-surface)]"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="name"
                        aria-invalid={!!error && !name}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="res-phone">{c(locale, 'phone')}</Label>
                      <Input
                        id="res-phone"
                        className="h-12 bg-[var(--bg-surface)]"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0… / +855…"
                        autoComplete="tel"
                        aria-invalid={!!error && !phoneValid}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="res-note">{c(locale, 'requests')}</Label>
                    <Textarea
                      id="res-note"
                      className="min-h-28 bg-[var(--bg-surface)]"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                    />
                  </div>

                  {error && (
                    <Alert
                      variant="destructive"
                      className="border-[var(--status-danger-ink)]/30 bg-[var(--status-danger-bg)] text-[var(--status-danger-ink)]"
                    >
                      <AlertCircle className="size-4" />
                      <AlertDescription className="text-[var(--status-danger-ink)]">
                        {error}
                      </AlertDescription>
                    </Alert>
                  )}

                  <Button
                    type="submit"
                    className="h-12 w-full rounded-full px-7 font-semibold sm:w-auto"
                  >
                    {c(locale, 'submitReservation')}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card className="bg-[var(--bg-surface-muted)] shadow-none">
              <CardContent className="space-y-5 p-6">
                <div>
                  <h3 className="text-xl">{c(locale, 'hours')}</h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {c(locale, 'hoursPending')}
                  </p>
                </div>
                <Separator />
                <div>
                  <h3 className="text-xl">{c(locale, 'reservationPolicy')}</h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {c(locale, 'reservationUnconfigured')}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </>
  );
}

export function Contact() {
  const { locale } = useSite();
  const [sent, setSent] = useState(false);
  const [topic, setTopic] = useState('general');

  return (
    <main className="pb-16">
      <section className="contact-hero">
        <div className="contact-hero-photo" aria-hidden="true" />
        <div className="contact-hero-scrim" aria-hidden="true" />
        <div className="wrap relative">
          <div className="max-w-xl">
            <div className="hero-eyebrow" lang={locale}>
              <span />
              {c(locale, 'getInTouch')}
            </div>
            <h1 className="mt-3 text-[42px] leading-tight sm:text-[52px]">
              {c(locale, 'navContact')}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[rgba(250,247,240,0.86)] sm:text-base">
              {c(locale, 'contactIntro')}
            </p>
          </div>
        </div>
        <svg
          className="contact-hero-wave"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 36C360 66 720 44 1080 18c150-10 265-8 360 2v40H0Z"
            fill="#FBF6EC"
          />
          <path
            d="M0 36C360 66 720 44 1080 18c150-10 265-8 360 2"
            fill="none"
            stroke="#B99A52"
            strokeWidth="2"
          />
        </svg>
      </section>

      <section className="wrap relative z-10 -mt-5 grid gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        {/* Left Card: Find us · Sample + Interactive Map Card */}
        <Card className="gap-0 overflow-hidden rounded-2xl border-[var(--border-subtle)] bg-[var(--bg-surface)] py-0 shadow-[0_12px_34px_rgba(23,61,43,0.08)]">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pr-5">
            <div className="inline-flex items-center gap-2.5 rounded-br-2xl border-b-2 border-[var(--accent-gold)] bg-[var(--brand-forest)] px-5 py-3.5 text-sm font-semibold text-[var(--text-inverse)]">
              <MapPin className="size-4 text-[var(--accent-gold)]" />
              <span>{c(locale, 'findUs')}</span>
            </div>
            <Badge
              variant="outline"
              className="hidden rounded-full border-[var(--border-subtle)] text-[11px] font-normal text-[var(--text-tertiary)] sm:inline-flex"
            >
              {c(locale, 'openDetails')}
            </Badge>
          </div>

          <CardContent className="space-y-5 p-5 sm:p-6">
            <div className="grid grid-cols-1 gap-4 border-b border-[var(--border-subtle)] pb-5 sm:grid-cols-[0.9fr_1.3fr_0.8fr] sm:divide-x sm:divide-[var(--border-subtle)]">
              <div className="flex items-start gap-2.5 sm:pr-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--brand-forest-soft)] text-[var(--brand-forest)]">
                  <MapPin className="size-4" />
                </span>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {c(locale, 'sampleAddress')}
                </p>
              </div>

              <div className="flex min-w-0 items-start gap-2.5 sm:px-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--brand-forest-soft)] text-[var(--brand-forest)]">
                  <Phone className="size-4" />
                </span>
                <div className="min-w-0 space-y-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {c(locale, 'contactPending')
                    .split(' · ')
                    .map((item) => (
                      <p key={item} className="m-0 break-words">
                        {item}
                      </p>
                    ))}
                </div>
              </div>

              <div className="flex items-start gap-2.5 sm:pl-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--brand-forest-soft)] text-[var(--brand-forest)]">
                  <Clock className="size-4" />
                </span>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {c(locale, 'hoursUnverified')}
                </p>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="relative h-64 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]">
              <iframe
                title={c(locale, 'contactMap')}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3303.2538512280394!2d104.89209207416643!3d11.556501744322924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31095112e1404815%3A0x1d6e282c9745010a!2sDark%20Night%20Coffee%20%26%20Milk%20Tea%2024H!5e1!3m2!1skm!2skh!4v1798024393076!5m2!1skm!2skh"
                className="h-full w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>

            {/* Bottom Gold-Tinted Shared Location Pin Bar */}
            <div className="flex flex-col gap-3 rounded-xl border border-[#E7D8B5] bg-[#FBF4E4] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#F1E1BC] text-[var(--accent-gold-ink)]">
                  <MapPin className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[var(--brand-walnut)]">
                    {c(locale, 'contactMap')}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {c(locale, 'mapPinNote')}
                  </p>
                </div>
              </div>
              <Button
                asChild
                className="h-10 shrink-0 rounded-full bg-[var(--brand-forest)] px-4 text-xs font-semibold text-[var(--text-inverse)] hover:bg-[var(--brand-forest-hover)]"
              >
                <a
                  href="https://maps.app.goo.gl/GGA7BxjUDBqt2tsQ8"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <span>{c(locale, 'mapDirections')}</span>
                  <ArrowRight className="size-3.5" />
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Right Card: Send an inquiry */}
        <Card className="gap-0 overflow-hidden rounded-2xl border-[var(--border-subtle)] bg-[var(--bg-surface)] py-0 shadow-[0_12px_34px_rgba(23,61,43,0.08)]">
          <div className="flex items-center gap-3 border-b-2 border-[var(--accent-gold)] bg-[var(--brand-forest)] px-6 py-4 text-[var(--text-inverse)]">
            <Send className="size-5 text-[var(--accent-gold)]" />
            <h2 className="font-heading text-2xl font-medium text-[var(--text-inverse)]">
              {c(locale, 'inquiry')}
            </h2>
          </div>

          <CardContent className="p-6">
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              {sent && (
                <Alert className="border-[var(--status-success-ink)]/30 bg-[var(--status-success-bg)] text-[var(--status-success-ink)]">
                  <CheckCircle2 className="size-4" />
                  <AlertDescription className="text-[var(--status-success-ink)]">
                    {c(locale, 'sentNotSent')}
                  </AlertDescription>
                </Alert>
              )}

              <div className="flex items-start gap-3">
                <span className="mt-7 flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--brand-forest-soft)] text-[var(--brand-forest)]">
                  <User className="size-4" />
                </span>
                <div className="flex-1 space-y-1.5">
                  <Label htmlFor="contact-name">{c(locale, 'name')}</Label>
                  <Input id="contact-name" className="h-11 bg-[var(--bg-canvas)]/50" required />
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-7 flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--brand-forest-soft)] text-[var(--brand-forest)]">
                  <Phone className="size-4" />
                </span>
                <div className="flex-1 space-y-1.5">
                  <Label htmlFor="contact-phone">{c(locale, 'phoneEmail')}</Label>
                  <Input id="contact-phone" className="h-11 bg-[var(--bg-canvas)]/50" required />
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-7 flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--brand-forest-soft)] text-[var(--brand-forest)]">
                  <Tag className="size-4" />
                </span>
                <div className="flex-1 space-y-1.5">
                  <Label>{c(locale, 'topic')}</Label>
                  <Select value={topic} onValueChange={setTopic}>
                    <SelectTrigger className="h-11 w-full bg-[var(--bg-canvas)]/50">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">{c(locale, 'general')}</SelectItem>
                      <SelectItem value="menu">{c(locale, 'menuTopic')}</SelectItem>
                      <SelectItem value="reservation">
                        {c(locale, 'reservationTopic')}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-7 flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--brand-forest-soft)] text-[var(--brand-forest)]">
                  <MessageSquare className="size-4" />
                </span>
                <div className="flex-1 space-y-1.5">
                  <Label htmlFor="contact-msg">{c(locale, 'message')}</Label>
                  <Textarea id="contact-msg" className="min-h-28 bg-[var(--bg-canvas)]/50" required />
                </div>
              </div>

              <Button
                type="submit"
                className="mt-2 h-12 w-full rounded-full bg-[var(--brand-forest)] px-7 font-semibold text-[var(--text-inverse)] hover:bg-[var(--brand-forest-hover)]"
              >
                <Send className="size-4" />
                <span>{c(locale, 'sendInquiry')}</span>
                <ArrowRight className="size-4" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}

export function CartPage() {
  const { cart, qty, locale, currency } = useSite();
  const rows = cart
    .map((line) => ({ line, dish: dishes.find((d) => d.slug === line.slug)! }))
    .filter((x) => x.dish);

  const total = rows.reduce(
    (s, x) =>
      s +
      (x.dish.price +
        (x.line.options.rice ? 150 : 0) +
        (x.line.options.sauce ? 100 : 0)) *
        x.line.quantity,
    0
  );

  return (
    <>
      <main className="wrap pb-16">
        <div className="page-head">
          <h1>{c(locale, 'cart')}</h1>
          <p className="mt-2 text-[var(--text-secondary)]">
            {c(locale, 'sampleItems')}
          </p>
        </div>

        {!rows.length ? (
          <Card className="bg-[var(--bg-surface-muted)] py-14 text-center shadow-none">
            <CardContent className="space-y-4">
              <ShoppingBag className="mx-auto size-10 text-[var(--accent-gold-ink)] opacity-70" />
              <h2>{c(locale, 'empty')}</h2>
              <Button asChild className="h-11 rounded-full px-7 font-semibold">
                <Link href="/menu">{c(locale, 'explore')}</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="detail-grid">
            <div className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5">
              {rows.map(({ line, dish: d }) => {
                const unit =
                  d.price +
                  (line.options.rice ? 150 : 0) +
                  (line.options.sauce ? 100 : 0);
                return (
                  <div className="cart-row grid grid-cols-[88px_1fr_auto] items-start gap-4 py-5" key={line.id}>
                    <img
                      src={photo(d.image)}
                      alt={locale === 'en' ? d.name : d.km}
                      className="h-20 w-22 rounded-lg object-cover"
                    />
                    <div className="min-w-0 space-y-2">
                      <h3>{locale === 'en' ? d.name : d.km}</h3>
                      <div className="flex flex-wrap gap-1.5 text-xs text-[var(--text-secondary)]">
                        <span>
                          {formatDemoPrice(unit, locale, currency)} ·{' '}
                          {c(locale, currency === 'USD' ? 'priceDemo' : 'approxDemo')}
                        </span>
                        <Badge variant="secondary" className="rounded-full">
                          {spiceLabel(locale, line.options.spice)}
                        </Badge>
                        {line.options.rice && (
                          <Badge variant="outline" className="rounded-full">
                            {addonText(locale, currency, 'rice')}
                          </Badge>
                        )}
                        {line.options.sauce && (
                          <Badge variant="outline" className="rounded-full">
                            {addonText(locale, currency, 'sauce')}
                          </Badge>
                        )}
                        {line.options.note && (
                          <span className="italic">“{line.options.note}”</span>
                        )}
                      </div>
                      <div className="quantity flex flex-wrap items-center gap-2 pt-1">
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          aria-label={c(locale, 'decrease')}
                          className="size-10 rounded-full"
                          onClick={() => qty(line.id, line.quantity - 1)}
                        >
                          <Minus className="size-4" />
                        </Button>
                        <span className="min-w-6 text-center font-semibold tabular-nums">
                          {line.quantity}
                        </span>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          aria-label={c(locale, 'increase')}
                          className="size-10 rounded-full"
                          onClick={() => qty(line.id, line.quantity + 1)}
                        >
                          <Plus className="size-4" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-10 rounded-full px-3 text-xs text-[var(--text-secondary)] hover:text-[var(--status-danger-ink)]"
                          onClick={() => qty(line.id, 0)}
                        >
                          <Trash2 className="size-3.5" />
                          {c(locale, 'cartRemove')}
                        </Button>
                      </div>
                    </div>
                    <b className="font-semibold tabular-nums text-[var(--brand-walnut)]">
                      {formatDemoPrice(unit * line.quantity, locale, currency)}
                    </b>
                  </div>
                );
              })}
            </div>

            <Card className="bg-[var(--bg-surface-muted)] shadow-none">
              <CardHeader>
                <CardTitle className="font-heading text-2xl">
                  {c(locale, 'cartSummary')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span>{c(locale, 'subtotal')}</span>
                  <b className="text-base tabular-nums text-[var(--brand-walnut)]">
                    {formatDemoPrice(total, locale, currency)}
                  </b>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  {c(locale, 'deliveryServer')}
                </p>
                <Button asChild className="h-12 w-full rounded-full font-semibold">
                  <Link href="/checkout">{c(locale, 'proceed')}</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </>
  );
}

export function Checkout() {
  const { cart, locale, currency } = useSite();
  const rows = cart
    .map((line) => ({ line, dish: dishes.find((d) => d.slug === line.slug)! }))
    .filter((x) => x.dish);
  const total = rows.reduce(
    (s, x) =>
      s +
      (x.dish.price +
        (x.line.options.rice ? 150 : 0) +
        (x.line.options.sauce ? 100 : 0)) *
        x.line.quantity,
    0
  );

  const [method, setMethod] = useState<'pickup' | 'delivery'>('pickup');
  const [pay, setPay] = useState<'cash' | 'khqr'>('cash');
  const [done, setDone] = useState(false);
  const [formError, setFormError] = useState('');
  const deliveryFee =
    method === 'delivery'
      ? total > FREE_DELIVERY_THRESHOLD_CENTS
        ? 0
        : DELIVERY_FEE_CENTS
      : 0;
  const grandTotal = total + deliveryFee;

  return (
    <>
      <main className="wrap pb-16">
        <div className="page-head">
          <h1>{c(locale, 'checkoutTitle')}</h1>
        </div>

        <Alert className="mb-6 border-[var(--border-subtle)] bg-[var(--status-warning-bg)] text-[var(--status-warning-ink)]">
          <Info className="size-4" />
          <AlertDescription className="text-[var(--status-warning-ink)]">
            {c(locale, 'checkoutWarning')}
          </AlertDescription>
        </Alert>

        {done ? (
          <Card className="bg-[var(--bg-surface-muted)] shadow-none">
            <CardHeader>
              <div className="flex flex-wrap gap-2">
                <StatusPill tone="warning">{c(locale, 'orderPending')}</StatusPill>
                <StatusPill tone="neutral">{c(locale, 'paymentUnpaid')}</StatusPill>
              </div>
              <CardTitle className="mt-2 font-heading text-3xl">
                {c(locale, 'orderPreview')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <p className="font-semibold">
                {c(locale, 'demoReference')} KT-DEMO-8921
              </p>
              <p className="text-[var(--text-secondary)]">
                {c(locale, 'noPayment')}
              </p>
              <Separator />
              <div className="space-y-2">
                <h3 className="text-lg">{c(locale, 'orderSnapshot')}</h3>
                {rows.map(({ line, dish: d }) => (
                  <p key={line.id} className="flex justify-between gap-4">
                    <span>
                      {locale === 'km' ? d.km : d.name} × {line.quantity} ·{' '}
                      {spiceLabel(locale, line.options.spice)}
                      {line.options.rice ? ` · ${addonText(locale, currency, 'rice')}` : ''}
                      {line.options.sauce ? ` · ${addonText(locale, currency, 'sauce')}` : ''}
                    </span>
                    <b className="tabular-nums">
                      {formatDemoPrice(
                        (d.price +
                          (line.options.rice ? 150 : 0) +
                          (line.options.sauce ? 100 : 0)) *
                          line.quantity,
                        locale,
                        currency
                      )}
                    </b>
                  </p>
                ))}
                <Separator />
                <p className="flex justify-between">
                  <span>{c(locale, 'subtotal')}</span>
                  <span className="tabular-nums">
                    {formatDemoPrice(total, locale, currency)}
                  </span>
                </p>
                {method === 'delivery' && (
                  <p className="flex justify-between text-[var(--text-secondary)]">
                    <span>{c(locale, 'deliveryFeeLabel')}</span>
                    <span className="tabular-nums">
                      {deliveryFee === 0
                        ? c(locale, 'freeDeliveryLabel')
                        : formatDemoPrice(deliveryFee, locale, currency)}
                    </span>
                  </p>
                )}
                <p className="flex justify-between font-semibold">
                  <span>{c(locale, 'estimatedTotalLabel')}</span>
                  <span className="tabular-nums">
                    {formatDemoPrice(grandTotal, locale, currency)}
                  </span>
                </p>
              </div>
              <Button asChild className="h-11 rounded-full px-6">
                <Link href="/menu">{c(locale, 'backMenu')}</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="detail-grid">
            <Card className="border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-sm)]">
              <CardContent className="p-6">
                <form
                  className="space-y-6"
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault();
                    const form = e.currentTarget;
                    const phoneValue =
                      form.querySelector<HTMLInputElement>('input[type=tel]')
                        ?.value ?? '';
                    if (!form.checkValidity()) {
                      setFormError(c(locale, 'requiredMessage'));
                      return;
                    }
                    if (!/^(0[0-9]{8,9}|\+855[0-9]{8,9})$/.test(phoneValue)) {
                      setFormError(c(locale, 'phoneError'));
                      return;
                    }
                    setFormError('');
                    setDone(true);
                  }}
                >
                  <div className="space-y-2.5">
                    <Label className="text-sm font-semibold">
                      {c(locale, 'fulfillment')}
                    </Label>
                    <RadioGroup
                      value={method}
                      onValueChange={(v) => setMethod(v as 'pickup' | 'delivery')}
                      className="grid gap-3 sm:grid-cols-2"
                    >
                      {(['pickup', 'delivery'] as const).map((value) => (
                        <Label
                          key={value}
                          htmlFor={`fulfill-${value}`}
                          className={cn(
                            'flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors',
                            method === value
                              ? 'border-[var(--brand-forest)] bg-[var(--brand-forest-soft)] font-semibold text-[var(--brand-forest)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                          )}
                        >
                          <RadioGroupItem id={`fulfill-${value}`} value={value} />
                          <span>{c(locale, value)}</span>
                        </Label>
                      ))}
                    </RadioGroup>
                  </div>

                  {method === 'delivery' && (
                    <div className="space-y-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/60 p-4">
                      <div className="space-y-2">
                        <Label htmlFor="chk-addr">{c(locale, 'address')}</Label>
                        <Input id="chk-addr" className="h-12 bg-[var(--bg-surface)]" required />
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="chk-sangkat">{c(locale, 'sangkat')}</Label>
                          <Input id="chk-sangkat" className="h-12 bg-[var(--bg-surface)]" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="chk-khan">{c(locale, 'khan')}</Label>
                          <Input id="chk-khan" className="h-12 bg-[var(--bg-surface)]" required />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="chk-landmark">{c(locale, 'landmark')}</Label>
                        <Input id="chk-landmark" className="h-12 bg-[var(--bg-surface)]" />
                      </div>
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="chk-name">{c(locale, 'customerName')}</Label>
                      <Input id="chk-name" className="h-12" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="chk-phone">{c(locale, 'phone')}</Label>
                      <Input
                        id="chk-phone"
                        type="tel"
                        className="h-12"
                        required
                        placeholder="0… / +855…"
                        autoComplete="tel"
                      />
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <Label className="text-sm font-semibold">
                      {c(locale, 'paymentPreview')}
                    </Label>
                    <RadioGroup
                      value={pay}
                      onValueChange={(v) => setPay(v as 'cash' | 'khqr')}
                      className="grid gap-3 sm:grid-cols-2"
                    >
                      {(['cash', 'khqr'] as const).map((value) => (
                        <Label
                          key={value}
                          htmlFor={`pay-${value}`}
                          className={cn(
                            'flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors',
                            pay === value
                              ? 'border-[var(--brand-forest)] bg-[var(--brand-forest-soft)] font-semibold text-[var(--brand-forest)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                          )}
                        >
                          <RadioGroupItem id={`pay-${value}`} value={value} />
                          <span>{c(locale, value)}</span>
                        </Label>
                      ))}
                    </RadioGroup>
                  </div>

                  {pay === 'khqr' && (
                    <div className="khqr-demo" aria-label={c(locale, 'demoQr')}>
                      <strong className="text-sm text-[var(--status-danger-ink)]">
                        {c(locale, 'demoQr')}
                      </strong>
                      <div className="qr-placeholder" aria-hidden="true">
                        <span className="qr-watermark">
                          {c(locale, 'qrDemoMark')} KHQR
                        </span>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {c(locale, 'qrExplainer')}
                      </p>
                    </div>
                  )}

                  {!rows.length && (
                    <Alert
                      role="status"
                      className="bg-[var(--status-warning-bg)] text-[var(--status-warning-ink)]"
                    >
                      <Info className="size-4" />
                      <AlertDescription className="text-[var(--status-warning-ink)]">
                        {c(locale, 'emptyCheckout')}
                      </AlertDescription>
                    </Alert>
                  )}

                  {formError && (
                    <Alert
                      variant="destructive"
                      className="border-[var(--status-danger-ink)]/30 bg-[var(--status-danger-bg)] text-[var(--status-danger-ink)]"
                    >
                      <AlertCircle className="size-4" />
                      <AlertDescription className="text-[var(--status-danger-ink)]">
                        {formError}
                      </AlertDescription>
                    </Alert>
                  )}

                  <Button
                    type="submit"
                    disabled={!rows.length}
                    className="h-12 w-full rounded-full px-7 font-semibold"
                  >
                    {c(locale, 'placeDemo')}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card className="bg-[var(--bg-surface-muted)] shadow-none">
              <CardHeader>
                <CardTitle className="font-heading text-2xl">
                  {c(locale, 'orderPreview')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                {rows.length ? (
                  rows.map(({ line, dish: d }) => (
                    <div key={line.id} className="flex justify-between gap-3">
                      <span className="text-[var(--text-secondary)]">
                        {locale === 'km' ? d.km : d.name} × {line.quantity} ·{' '}
                        {spiceLabel(locale, line.options.spice)}
                        {line.options.rice
                          ? ` · ${addonText(locale, currency, 'rice')}`
                          : ''}
                        {line.options.sauce
                          ? ` · ${addonText(locale, currency, 'sauce')}`
                          : ''}
                      </span>
                      <b className="shrink-0 tabular-nums">
                        {formatDemoPrice(
                          (d.price +
                            (line.options.rice ? 150 : 0) +
                            (line.options.sauce ? 100 : 0)) *
                            line.quantity,
                          locale,
                          currency
                        )}
                      </b>
                    </div>
                  ))
                ) : (
                  <p className="text-[var(--text-secondary)]">
                    {c(locale, 'emptyCheckout')}
                  </p>
                )}
                <Separator />
                <div className="flex justify-between">
                  <span>{c(locale, 'subtotal')}</span>
                  <span className="tabular-nums">
                    {formatDemoPrice(total, locale, currency)}
                  </span>
                </div>
                {method === 'delivery' && (
                  <div className="flex justify-between text-[var(--text-secondary)]">
                    <span>{c(locale, 'deliveryFeeLabel')}</span>
                    <span className="tabular-nums">
                      {deliveryFee === 0
                        ? c(locale, 'freeDeliveryLabel')
                        : formatDemoPrice(deliveryFee, locale, currency)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between font-semibold text-[var(--brand-walnut)]">
                  <span>{c(locale, 'estimatedTotalLabel')}</span>
                  <b className="tabular-nums">
                    {formatDemoPrice(grandTotal, locale, currency)}
                  </b>
                </div>
                <p className="text-xs text-[var(--text-tertiary)]">
                  {c(locale, 'deliveryServer')}
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </>
  );
}

export function Admin() {
  const { locale, setLocale, currency, setCurrency } = useSite();
  const [tab, setTab] = useState('overview');
  const menuRows = dishes.slice(0, 4);
  const reservations = [
    ['KT-RES-2401', '2026-12-24', '18:30', '2'],
    ['KT-RES-2402', '2026-12-24', '20:00', '4'],
    ['KT-RES-2403', '2026-12-25', '12:00', '3'],
  ];

  const ordersTable = (
    <Card className="border-[var(--border-subtle)] bg-[var(--bg-surface)] py-0 shadow-none">
      <CardHeader className="px-5 pt-5 pb-3">
        <CardTitle className="font-heading text-xl">
          {c(locale, 'adminRecent')}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-0 pb-2">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="px-5">{c(locale, 'adminRef')}</TableHead>
              <TableHead>{c(locale, 'adminOrderStatus')}</TableHead>
              <TableHead>{c(locale, 'adminPaymentStatus')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {['KT-DEMO-8921', 'KT-DEMO-8922', 'KT-DEMO-8923'].map((x, i) => (
              <TableRow key={x}>
                <TableCell className="px-5 font-medium tabular-nums">{x}</TableCell>
                <TableCell>
                  <StatusPill
                    tone={i === 0 ? 'warning' : i === 1 ? 'info' : 'success'}
                  >
                    {[
                      c(locale, 'pendingLabel'),
                      c(locale, 'preparingLabel'),
                      c(locale, 'readyLabel'),
                    ][i]}
                  </StatusPill>
                </TableCell>
                <TableCell>
                  <StatusPill tone="neutral">{c(locale, 'unpaidLabel')}</StatusPill>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  const menuTable = (
    <Card className="border-[var(--border-subtle)] bg-[var(--bg-surface)] py-0 shadow-none">
      <CardHeader className="px-5 pt-5 pb-3">
        <CardTitle className="font-heading text-xl">
          {c(locale, 'adminMenu')}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-0 pb-2">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="px-5">{c(locale, 'adminDish')}</TableHead>
              <TableHead>{c(locale, 'adminCategory')}</TableHead>
              <TableHead>{c(locale, 'adminPrice')}</TableHead>
              <TableHead>{c(locale, 'adminAvailability')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {menuRows.map((d) => (
              <TableRow key={d.slug}>
                <TableCell className="px-5 font-medium">
                  {locale === 'km' ? d.km : d.name}
                </TableCell>
                <TableCell>{categoryLabel(locale, d.category)}</TableCell>
                <TableCell className="tabular-nums">
                  {formatDemoPrice(d.price, locale, currency)}
                </TableCell>
                <TableCell>
                  <StatusPill tone="success">
                    {c(locale, 'availableStatus')}
                  </StatusPill>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  const reservationsTable = (
    <Card className="border-[var(--border-subtle)] bg-[var(--bg-surface)] py-0 shadow-none">
      <CardHeader className="px-5 pt-5 pb-3">
        <CardTitle className="font-heading text-xl">
          {c(locale, 'adminReservations')}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-0 pb-2">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="px-5">{c(locale, 'adminRef')}</TableHead>
              <TableHead>{c(locale, 'date')}</TableHead>
              <TableHead>{c(locale, 'time')}</TableHead>
              <TableHead>{c(locale, 'partySize')}</TableHead>
              <TableHead>{c(locale, 'statusDemo')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reservations.map((row) => (
              <TableRow key={row[0]}>
                <TableCell className="px-5 font-medium tabular-nums">{row[0]}</TableCell>
                <TableCell className="tabular-nums">{row[1]}</TableCell>
                <TableCell>{reservationTimeLabel(locale, row[2])}</TableCell>
                <TableCell className="tabular-nums">{row[3]}</TableCell>
                <TableCell>
                  <StatusPill tone="warning">{c(locale, 'pendingLabel')}</StatusPill>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  return (
    <>
      <div className="admin">
        <aside className="flex flex-col gap-5">
          <div className="flex items-center gap-2.5">
            <BrandMark />
            <div>
              <h2 className="font-heading text-xl text-[var(--text-inverse)]">
                Khmer Table
              </h2>
              <p className="text-xs text-[var(--accent-gold)]">
                {c(locale, 'adminSample')}
              </p>
            </div>
          </div>

          <nav className="flex flex-col gap-1" aria-label="Admin sections">
            {[
              ['overview', c(locale, 'adminOverview')],
              ['orders', c(locale, 'adminOrders')],
              ['menu', c(locale, 'adminMenu')],
              ['reservations', c(locale, 'adminReservations')],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={cn(
                  'flex min-h-11 items-center rounded-full px-4 text-left text-sm font-medium transition-colors',
                  tab === key
                    ? 'bg-[var(--brand-forest-hover)] text-[var(--accent-gold)]'
                    : 'text-[var(--text-inverse)] hover:bg-[var(--brand-forest-hover)]'
                )}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="mt-auto space-y-3 border-t border-[var(--border-dark-soft)] pt-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-gold)] hover:underline"
            >
              <ArrowLeft className="size-3.5" />
              {c(locale, 'backToSite')}
            </Link>
            <p className="text-xs leading-relaxed text-[var(--text-inverse-muted)]">
              {c(locale, 'currencyAssumption')}
            </p>
          </div>
        </aside>

        <main className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Alert className="flex-1 border-[var(--border-subtle)] bg-[var(--status-warning-bg)] py-2.5 text-[var(--status-warning-ink)]">
              <Info className="size-4" />
              <AlertTitle className="text-xs font-semibold text-[var(--status-warning-ink)]">
                {c(locale, 'adminPreview')}
              </AlertTitle>
            </Alert>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setLocale(locale === 'en' ? 'km' : 'en')}
                aria-label={c(locale, 'switchLanguage')}
                className="h-10 rounded-full px-3.5 text-xs font-semibold"
              >
                <Globe className="size-3.5" />
                {locale === 'en' ? 'ខ្មែរ' : 'EN'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setCurrency(currency === 'USD' ? 'KHR' : 'USD')}
                aria-label={c(locale, 'toggleCurrency')}
                className="h-10 rounded-full px-3.5 text-xs font-semibold"
              >
                {currency} / {currency === 'USD' ? 'KHR' : 'USD'}
              </Button>
            </div>
          </div>

          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="h-auto flex-wrap gap-1 rounded-full bg-[var(--bg-surface-muted)] p-1">
              <TabsTrigger value="overview" className="rounded-full px-4 py-1.5">
                {c(locale, 'adminOverview')}
              </TabsTrigger>
              <TabsTrigger value="orders" className="rounded-full px-4 py-1.5">
                {c(locale, 'adminOrders')}
              </TabsTrigger>
              <TabsTrigger value="menu" className="rounded-full px-4 py-1.5">
                {c(locale, 'adminMenu')}
              </TabsTrigger>
              <TabsTrigger value="reservations" className="rounded-full px-4 py-1.5">
                {c(locale, 'adminReservations')}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-5 space-y-6">
              <h1>{c(locale, 'adminOverview')}</h1>
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {[
                  [c(locale, 'adminOrders'), '24'],
                  [
                    c(locale, 'adminSales'),
                    formatDemoPrice(48600, locale, currency),
                  ],
                  [
                    c(locale, 'adminAverage'),
                    formatDemoPrice(2000, locale, currency),
                  ],
                  [c(locale, 'adminReservations'), '8'],
                ].map(([label, val]) => (
                  <Card key={label} className="border-[var(--border-subtle)] shadow-none">
                    <CardContent className="p-5">
                      <p className="text-xs text-[var(--text-tertiary)]">
                        {label} · {c(locale, 'adminSample')}
                      </p>
                      <p className="mt-2 font-heading text-3xl font-medium tabular-nums text-[var(--brand-walnut)]">
                        {val}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              {ordersTable}
              {menuTable}
              {reservationsTable}
            </TabsContent>

            <TabsContent value="orders" className="mt-5">
              {ordersTable}
            </TabsContent>
            <TabsContent value="menu" className="mt-5">
              {menuTable}
            </TabsContent>
            <TabsContent value="reservations" className="mt-5">
              {reservationsTable}
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </>
  );
}
