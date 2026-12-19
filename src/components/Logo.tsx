import { useState, useEffect } from 'react';

interface Props {
  url: string;
  name: string;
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

function getInitials(name: string): string {
  return name
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

function hashColor(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hues = [200, 220, 240, 260, 280, 300, 320, 340, 20, 40, 60];
  return `hsl(${hues[Math.abs(hash) % hues.length]}, 65%, 45%)`;
}

export function Logo({ url, name, size = 32, className }: Props) {
  const domain = getDomain(url);
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!domain || url === '#') {
      setError(true);
      return;
    }
    const faviconUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=${size * 2}`;
    const img = new Image();
    img.onload = () => {
      setImgSrc(faviconUrl);
    };
    img.onerror = () => setError(true);
    img.src = faviconUrl;
  }, [domain, url, size]);

  if (error || !domain || url === '#') {
    const bgColor = hashColor(name);
    return (
      <div
        className={`logo-fallback ${className || ''}`}
        style={{
          width: size,
          height: size,
          borderRadius: size < 20 ? 4 : 8,
          background: bgColor,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 600,
          fontSize: size * 0.35,
          fontFamily: 'var(--font-display), sans-serif',
          flexShrink: 0,
        }}
        aria-label={name}
      >
        {getInitials(name)}
      </div>
    );
  }

  return (
    <img
      src={imgSrc!}
      alt=""
      width={size}
      height={size}
      className={className}
      style={{ borderRadius: size < 20 ? 4 : 8, flexShrink: 0 }}
      loading="lazy"
      aria-label={name}
    />
  );
}
