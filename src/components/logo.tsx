import { cn } from '@/lib/utils';
import { Icons } from '@/components/icons';

/** Deskly brand mark — an inbox glyph in a rounded square, with optional wordmark. */
export function Logo({
  className,
  showWordmark = true,
  size = 'md'
}: {
  className?: string;
  showWordmark?: boolean;
  size?: 'sm' | 'md';
}) {
  const box = size === 'sm' ? 'size-7' : 'size-8';
  const glyph = size === 'sm' ? 'size-4' : 'size-5';
  return (
    <span className={cn('flex items-center gap-2', className)}>
      <span
        className={cn(
          'bg-primary text-primary-foreground flex items-center justify-center rounded-lg shadow-sm',
          box
        )}
      >
        <Icons.inbox className={glyph} />
      </span>
      {showWordmark && <span className='text-lg font-semibold tracking-tight'>Deskly</span>}
    </span>
  );
}
