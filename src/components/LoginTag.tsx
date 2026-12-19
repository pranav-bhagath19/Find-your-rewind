import { Lock } from 'lucide-react';

export function LoginTag() {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-chip border border-border bg-surface px-2.5 py-0.5 text-[11px] font-medium text-secondary"
      style={{ fontFamily: 'var(--font-mono)' }}
      aria-label="Login required"
    >
      <Lock className="w-3 h-3 text-muted" aria-hidden="true" />
      Login required
    </span>
  );
}
