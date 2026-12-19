import { Lock } from 'lucide-react';

export function LoginTag() {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-bold uppercase border-2 border-yellow text-yellow bg-bg"
      style={{ fontFamily: 'var(--font-label)' }}
      aria-label="Login required"
    >
      <Lock className="w-3 h-3" aria-hidden="true" />
      LOCKED
    </span>
  );
}
