import { useState, useEffect } from 'react';
import { CATEGORY_COLOR_VAR } from '../lib/categoryColors';
import type { Category } from '../types';

interface Props {
  url: string;
  name: string;
  logo?: string;
  category?: Category;
  size?: number;
  padding?: number;
  className?: string;
}

function getDomain(url: string): string | null {
  try {
    const u = new URL(url);
    return u.hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
}

function getInitial(name: string): string {
  const clean = name.replace(/^EXAMPLE\s*[—-]\s*/i, '').trim();
  return (clean[0] || name[0] || 'R').toUpperCase();
}

export function Logo({ url, name, logo, category = 'other', size = 64, padding = 8, className = '' }: Props) {
  const domain = getDomain(url);
  const customSrc = logo && logo.trim() ? logo : null;
  const faviconSrc =
    !customSrc && domain && url !== '#'
      ? `https://www.google.com/s2/favicons?domain=${domain}&sz=128`
      : null;

  const [loadedSrc, setLoadedSrc] = useState<string | null>(customSrc);
  const [failed, setFailed] = useState(!customSrc && !faviconSrc);

  useEffect(() => {
    if (customSrc) {
      setLoadedSrc(customSrc);
      setFailed(false);
      return;
    }
    if (!faviconSrc) {
      setLoadedSrc(null);
      setFailed(true);
      return;
    }
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      if (img.naturalWidth < 48 || img.naturalHeight < 48) {
        setFailed(true);
      } else {
        setLoadedSrc(faviconSrc);
        setFailed(false);
      }
    };
    img.onerror = () => {
      if (!cancelled) setFailed(true);
    };
    img.src = faviconSrc;
    return () => {
      cancelled = true;
    };
  }, [customSrc, faviconSrc]);

  const ringColor = CATEGORY_COLOR_VAR[category];

  if (failed || !loadedSrc) {
    return (
      <div
        className={`shrink-0 flex items-center justify-center rounded-full bg-surface-raised font-semibold select-none ${className}`}
        style={{
          width: size,
          height: size,
          color: ringColor,
          boxShadow: `0 0 0 2px color-mix(in srgb, ${ringColor} 45%, transparent), 0 0 18px color-mix(in srgb, ${ringColor} 25%, transparent)`,
          fontFamily: 'var(--font-mono)',
          fontSize: Math.max(12, Math.round(size * 0.36)),
        }}
        aria-hidden="true"
      >
        {getInitial(name)}
      </div>
    );
  }

  return (
    <div
      className={`shrink-0 flex items-center justify-center rounded-full bg-logo-tile ${className}`}
      style={{
        width: size,
        height: size,
        padding,
        boxShadow: `0 0 0 2px color-mix(in srgb, ${ringColor} 35%, transparent), 0 0 20px color-mix(in srgb, ${ringColor} 22%, transparent)`,
      }}
    >
      <img
        src={loadedSrc}
        alt=""
        width={Math.max(12, size - padding * 2)}
        height={Math.max(12, size - padding * 2)}
        loading="lazy"
        className="w-full h-full object-contain"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
