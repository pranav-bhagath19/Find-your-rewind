import { Lock } from 'lucide-react';

export function LoginTag() {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-badge border border-border bg-bg px-2 py-0.5 text-[11px] font-medium text-secondary"
      style={{ fontFamily: 'var(--font-mono)' }}
      aria-label="Login required"
    >
      <Lock className="w-3 h-3 text-warning" aria-hidden="true" />
      Login required
    </span>
  );
}
