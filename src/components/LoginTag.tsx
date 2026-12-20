import { Lock, Unlock } from 'lucide-react';

export function LoginTag({ requiresLogin }: { requiresLogin: boolean }) {
  if (!requiresLogin) {
    return (
      <span
        className="inline-flex items-center gap-1 text-[11px] text-fg uppercase tracking-wider whitespace-nowrap"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        <Unlock className="w-3 h-3 text-muted shrink-0" aria-hidden="true" />
        OPEN
      </span>
    );
  }

  return (
    <span
      className="inline-flex items-center gap-1 text-[11px] text-accent uppercase tracking-wider font-semibold whitespace-nowrap"
      style={{ fontFamily: 'var(--font-mono)' }}
    >
      <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
      LOGIN
    </span>
  );
}
