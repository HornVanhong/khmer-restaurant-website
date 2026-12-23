'use client';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export type StatusTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'gold';

const TONE_CLASSES: Record<StatusTone, string> = {
  success:
    'bg-[var(--status-success-bg)] text-[var(--status-success-ink)] border-transparent',
  warning:
    'bg-[var(--status-warning-bg)] text-[var(--status-warning-ink)] border-transparent',
  danger:
    'bg-[var(--status-danger-bg)] text-[var(--status-danger-ink)] border-transparent',
  info:
    'bg-[var(--status-info-bg)] text-[var(--status-info-ink)] border-transparent',
  neutral:
    'bg-[var(--status-neutral-bg)] text-[var(--status-neutral-ink)] border-transparent',
  gold:
    'bg-[var(--accent-gold-tint)] text-[var(--accent-gold-ink)] border-transparent',
};

export function StatusPill({
  tone = 'neutral',
  className,
  children,
}: {
  tone?: StatusTone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Badge
      variant="secondary"
      className={cn(
        'h-auto rounded-full px-3 py-1 text-xs font-medium tracking-normal',
        TONE_CLASSES[tone],
        className
      )}
    >
      {children}
    </Badge>
  );
}
