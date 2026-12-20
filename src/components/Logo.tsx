import { useState, useEffect } from 'react';
import { CATEGORY_COLOR_VAR } from '../lib/categoryColors';
import type { Category } from '../types';

interface Props {
  url: string;
  name: string;
  logo?: string;
  category?: Category;
  size?: number;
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

export function Logo({ url, name, logo, category = 'other', size = 48, className = '' }: Props) {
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

  if (failed || !loadedSrc) {
    return (
      <div
        className={`shrink-0 flex items-center justify-center rounded-[8px] border border-border bg-surface-raised font-semibold select-none ${className}`}
        style={{
          width: size,
          height: size,
          color: CATEGORY_COLOR_VAR[category],
          fontFamily: 'var(--font-mono)',
          fontSize: Math.max(15, Math.round(size * 0.38)),
        }}
        aria-hidden="true"
      >
        {getInitial(name)}
      </div>
    );
  }

  return (
    <div
      className={`shrink-0 flex items-center justify-center rounded-[10px] ring-1 ring-white/20 bg-logo-tile p-2 ${className}`}
      style={{ width: size, height: size }}
    >
      <img
        src={loadedSrc}
        alt=""
        width={size - 16}
        height={size - 16}
        loading="lazy"
        className="w-full h-full object-contain"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
