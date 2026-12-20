import { useState } from 'react';
import { type Category } from '../types';

function extractDomain(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
}

interface LogoProps {
  url: string;
  name: string;
  logo?: string;
  logoDomain?: string;
  category?: Category;
  size?: number;
  padding?: number;
  className?: string;
}

function isGenericHost(hostname: string): boolean {
  const h = hostname.toLowerCase();
  return (
    h.endsWith('.vercel.app') ||
    h.endsWith('.netlify.app') ||
    h.endsWith('.github.io') ||
    h.endsWith('.pages.dev')
  );
}

export function Logo({
  url,
  name,
  logo,
  logoDomain,
  size = 72,
  padding = 10,
  className = '',
}: LogoProps) {
  const rawHost = extractDomain(url);
  const domain = logoDomain || (rawHost && !isGenericHost(rawHost) ? rawHost : '');
  const src = logo || (domain ? `https://www.google.com/s2/favicons?domain=${domain}&sz=128` : '');
  const [failed, setFailed] = useState(!src);

  const initial = (name || '?').trim().charAt(0).toUpperCase();

  return (
    <div
      className={`shrink-0 overflow-hidden flex items-center justify-center border-2 border-ink ${className}`}
      style={{
        width: size,
        height: size,
        padding: failed ? 0 : padding,
        backgroundColor: '#FFFFFF',
      }}
      aria-hidden="true"
    >
      {!failed && src ? (
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          onLoad={(e) => {
            const img = e.currentTarget;
            if (!logo && img.naturalWidth > 0 && img.naturalWidth < 48) {
              setFailed(true);
            }
          }}
          onError={() => setFailed(true)}
          className="w-full h-full object-contain"
        />
      ) : (
        <div
          className="w-full h-full flex items-center justify-center bg-ink text-bone font-bold select-none"
          style={{
            fontFamily: 'var(--font-pixel)',
            fontSize: Math.max(14, Math.round(size * 0.44)),
          }}
        >
          {initial}
        </div>
      )}
    </div>
  );
}
