import { useState, useEffect } from 'react';

interface Props {
  url: string;
  name: string;
  logo?: string;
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

const GRADIENTS = [
  'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)',
  'linear-gradient(135deg, #6366F1 0%, #4338CA 100%)',
  'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)',
  'linear-gradient(135deg, #0EA5E9 0%, #0369A1 100%)',
  'linear-gradient(135deg, #10B981 0%, #047857 100%)',
  'linear-gradient(135deg, #F59E0B 0%, #B45309 100%)',
];

function hashGradient(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return GRADIENTS[Math.abs(hash) % GRADIENTS.length];
}

export function Logo({ url, name, logo, size = 56, className = '' }: Props) {
  const domain = getDomain(url);
  const customSrc = logo && logo.trim() ? logo : null;
  const faviconSrc = !customSrc && domain && url !== '#'
    ? `https://www.google.com/s2/favicons?domain=${domain}&sz=128`
    : null;
  const candidateSrc = customSrc ?? faviconSrc;

  const [loadedSrc, setLoadedSrc] = useState<string | null>(customSrc);
  const [failed, setFailed] = useState(!candidateSrc);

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
        className={`shrink-0 flex items-center justify-center rounded-[12px] text-fg font-bold select-none ${className}`}
        style={{
          width: size,
          height: size,
          background: hashGradient(name),
          fontSize: Math.round(size * 0.4),
          letterSpacing: '-0.02em',
        }}
        aria-hidden="true"
      >
        {getInitial(name)}
      </div>
    );
  }

  return (
    <div
      className={`shrink-0 flex items-center justify-center rounded-[12px] bg-logo-tile p-2 ${className}`}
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
