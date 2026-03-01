'use client';

import type { Locale } from '@/lib/constants/labels';

interface DebugPanelProps {
  userId: string | null;
  locale: Locale;
  transactionsLoaded?: number;
}

export function DebugPanel({ userId, locale, transactionsLoaded }: DebugPanelProps) {
  if (process.env.NODE_ENV === 'production') {
    return null;
  }

  return (
    <div className="fixed bottom-3 end-3 z-50 rounded-md border border-border/60 bg-card/90 px-3 py-2 text-xs text-muted-foreground shadow-sm">
      <div>userId: {userId ?? 'anonymous'}</div>
      <div>locale: {locale}</div>
      {typeof transactionsLoaded === 'number' && (
        <div>transactionsLoaded: {transactionsLoaded}</div>
      )}
    </div>
  );
}

