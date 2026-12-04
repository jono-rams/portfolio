'use client';

import { useEffect, useRef } from 'react';
import {
  ADSENSE_CLIENT_ID,
  isPlaceholderAdSlot,
} from '@/config/monetization';

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

type AdSlotFormat = 'horizontal' | 'rectangle' | 'vertical' | 'auto';

type AdSlotProps = {
  slot: string;
  format?: AdSlotFormat;
  contained?: boolean;
  className?: string;
};

const RESERVED_HEIGHT_CLASSES: Record<AdSlotFormat, string> = {
  horizontal: 'h-[100px] sm:h-[90px]',
  rectangle: 'h-[250px]',
  vertical: 'h-[600px]',
  auto: 'h-[100px] sm:h-[90px]',
};

/**
 * Zero-CLS Google AdSense container safe for React 19 Strict Mode and App Router transitions.
 * Renders a restrained reserved-height placeholder until a live numeric slot ID is configured.
 */
export default function AdSlot({
  slot,
  format = 'horizontal',
  contained = true,
  className = '',
}: AdSlotProps) {
  const insRef = useRef<HTMLModElement | null>(null);
  const pushedRef = useRef(false);
  const isPlaceholder = isPlaceholderAdSlot(slot);

  useEffect(() => {
    if (isPlaceholder || pushedRef.current) {
      return;
    }

    const insElement = insRef.current;
    if (!insElement) {
      return;
    }

    if (insElement.getAttribute('data-adsbygoogle-status')) {
      pushedRef.current = true;
      return;
    }

    try {
      pushedRef.current = true;
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore AdSense push errors in local dev, ad-blocked sessions, or Strict Mode re-mounts
    }
  }, [isPlaceholder, slot]);

  const heightClass = RESERVED_HEIGHT_CLASSES[format];

  const slotBox = (
    <div
      className={`w-full ${heightClass} overflow-hidden rounded-lg border border-line bg-surface/50 flex items-center justify-center`}
    >
      {isPlaceholder ? (
        <p className="text-[length:var(--text-sm)] text-text-secondary/75 select-none">
          Sponsored space
        </p>
      ) : (
        <ins
          ref={insRef}
          className="adsbygoogle block w-full h-full"
          style={{ display: 'block', width: '100%', height: '100%' }}
          data-ad-client={ADSENSE_CLIENT_ID}
          data-ad-slot={slot}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      )}
    </div>
  );

  return (
    <aside aria-label="Sponsored content" className={`w-full ${className}`}>
      {contained ? (
        <div className="max-w-6xl mx-auto px-6 sm:px-8">{slotBox}</div>
      ) : (
        slotBox
      )}
    </aside>
  );
}
