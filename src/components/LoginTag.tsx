import { Lock, Unlock } from 'lucide-react';

export function LoginTag({ requiresLogin }: { requiresLogin: boolean }) {
  if (!requiresLogin) {
    return (
      <span
        className="inline-flex items-center gap-1 text-[11px] text-fg uppercase tracking-wider"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        <Unlock className="w-3 h-3 text-muted" aria-hidden="true" />
        OPEN
      </span>
    );
  }

  return (
    <span
      className="inline-flex items-center gap-1 text-[11px] text-accent uppercase tracking-wider font-semibold"
      style={{ fontFamily: 'var(--font-mono)' }}
    >
      <Lock className="w-3 h-3" aria-hidden="true" />
      LOGIN REQUIRED
    </span>
  );
}
