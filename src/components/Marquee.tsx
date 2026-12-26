import { Swords } from 'lucide-react';

const WORDS = [
  'PAID SCRIMS',
  'COMPETITIVE LOBBIES',
  'CUSTOM ROOMS',
  'TOURNAMENTS',
  'FREE FIRE',
  'DOMINATE THE LOBBY',
];

export function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-ink-900/60 py-4">
      <div className="flex w-max animate-marquee items-center gap-8 pr-8">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-display text-sm font-bold tracking-[0.3em] text-white/60">{w}</span>
            <Swords className="h-4 w-4 text-white/30" />
          </span>
        ))}
      </div>
    </div>
  );
}
