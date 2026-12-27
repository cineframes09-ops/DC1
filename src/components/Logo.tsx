import { cn } from '@/lib/utils';

const logoSource = `${import.meta.env.BASE_URL}desi-clutch-logo.png`;

export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src={logoSource}
      alt="DESI CLUTCH"
      className={cn('h-auto w-full object-contain', className)}
    />
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#home" className="group block shrink-0">
      <LogoMark
        className={cn(
          'transition-transform duration-300 group-hover:scale-[1.03]',
          compact ? 'w-32 sm:w-36' : 'w-40 sm:w-44',
        )}
      />
    </a>
  );
}
