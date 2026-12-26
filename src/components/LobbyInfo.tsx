import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Clock3,
  Coins,
  Crosshair,
  Gift,
  Hash,
  LockKeyhole,
  Map,
  Shield,
  Swords,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { LOBBIES, SITE } from '@/data/site';
import { Reveal, SectionHeading } from '@/components/shared';
import { WhatsAppGlyph } from '@/components/ui';

const ICONS = {
  crosshair: Crosshair,
  users: Users,
  shield: Shield,
  swords: Swords,
  trophy: Trophy,
} as const;

type Lobby = (typeof LOBBIES)[number];

type DetailItem = {
  label: string;
  value: string;
  icon: LucideIcon;
};

function LobbyModal({ lobby, onClose }: { lobby: Lobby; onClose: () => void }) {
  const hasPerKillPrice = 'perKillPrice' in lobby.details;
  const detailItems: DetailItem[] = [
    { label: 'ENTRY FEE', value: lobby.details.entryFee, icon: Coins },
    ...(hasPerKillPrice
      ? [{ label: 'PER KILL PRICE', value: lobby.details.perKillPrice, icon: Gift }]
      : []),
    { label: 'PRIZE POOL', value: lobby.details.prizePool, icon: Trophy },
    { label: 'MATCH TIMING', value: lobby.details.matchTiming, icon: Clock3 },
    { label: 'MAP', value: lobby.details.map, icon: Map },
    { label: 'ROOM ID', value: lobby.details.roomId, icon: Hash },
    { label: 'ROOM PASSWORD', value: lobby.details.roomPassword, icon: LockKeyhole },
  ];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-end justify-center overflow-y-auto bg-black/80 p-0 backdrop-blur-md sm:items-center sm:p-6"
      role="presentation"
    >
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
        className="clip-notch relative max-h-[92svh] w-full overflow-y-auto border border-white/20 bg-ink-900 p-6 shadow-[0_0_80px_rgba(255,255,255,0.12)] sm:max-w-2xl sm:p-8"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lobby-modal-title"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lobby details"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-white/15 text-white/60 transition-colors hover:border-white hover:bg-white hover:text-black"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-12">
          <span className="font-mono text-[10px] tracking-[0.35em] text-white/40">
            LOBBY {lobby.number} / DETAILS
          </span>
          <h3 id="lobby-modal-title" className="mt-2 font-display text-2xl font-bold tracking-wide sm:text-3xl">
            {lobby.name}
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="border border-white/20 bg-white/[0.06] px-3 py-1.5 font-mono text-[10px] tracking-[0.25em] text-white/70">
              GAME MODE: {lobby.gameMode}
            </span>
            <span className="border border-white/20 bg-white/[0.06] px-3 py-1.5 font-mono text-[10px] tracking-[0.25em] text-white/70">
              TYPE: {lobby.type}
            </span>
          </div>
        </div>

        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {detailItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="border border-white/10 bg-ink-950/70 p-4">
                <div className="flex items-center gap-2 text-white/40">
                  <Icon className="h-4 w-4" />
                  <span className="font-mono text-[10px] tracking-[0.24em]">{item.label}</span>
                </div>
                <p className="mt-2 font-display text-sm font-bold tracking-[0.1em] text-white/85">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-3 border border-white/10 bg-ink-950/70 p-4">
          <div className="flex items-center gap-2 text-white/40">
            <Shield className="h-4 w-4" />
            <span className="font-mono text-[10px] tracking-[0.24em]">RULES</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-white/65">{lobby.details.rules}</p>
        </div>

        <a
          href={SITE.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex w-full items-center justify-center gap-3 border border-white/60 bg-white px-6 py-4 font-display text-sm font-bold tracking-[0.15em] text-black transition-all duration-300 hover:shadow-[0_0_36px_rgba(255,255,255,0.35)]"
        >
          <WhatsAppGlyph className="h-5 w-5" />
          JOIN WHATSAPP
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </motion.div>
    </motion.div>
  );
}

export function LobbyInfo() {
  const [selectedLobby, setSelectedLobby] = useState<Lobby | null>(null);

  return (
    <section id="lobby" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 bg-grid-fade bg-[size:56px_56px] opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,black,transparent)]" />
      <div className="absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.04] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading kicker="// 03 — CHOOSE YOUR BATTLE" title="LOBBY INFORMATION" />

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {LOBBIES.map((lobby, index) => {
            const Icon = ICONS[lobby.icon];
            return (
              <Reveal key={lobby.id} delay={index * 0.08}>
                <motion.article
                  whileHover={{ y: -9 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="card-glow group relative flex h-full flex-col overflow-hidden border border-white/10 bg-ink-900/75 p-6 backdrop-blur-sm sm:p-7"
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute right-5 top-5 font-mono text-[10px] tracking-[0.3em] text-white/25">
                    {lobby.number}
                  </span>
                  <div className="mb-7 flex h-14 w-14 items-center justify-center border border-white/15 bg-white/[0.05] transition-all duration-500 group-hover:border-white/50 group-hover:bg-white group-hover:text-black">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="border border-white/15 px-2.5 py-1 font-mono text-[9px] tracking-[0.2em] text-white/50">
                      {lobby.gameMode}
                    </span>
                    <span className="border border-white/15 px-2.5 py-1 font-mono text-[9px] tracking-[0.2em] text-white/50">
                      {lobby.type}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold tracking-wide">{lobby.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-white/50">{lobby.description}</p>
                  <button
                    type="button"
                    onClick={() => setSelectedLobby(lobby)}
                    className="mt-7 inline-flex w-full items-center justify-between border border-white/20 px-4 py-3 font-mono text-[11px] font-bold tracking-[0.25em] transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
                  >
                    VIEW LOBBY
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedLobby && <LobbyModal lobby={selectedLobby} onClose={() => setSelectedLobby(null)} />}
      </AnimatePresence>
    </section>
  );
}
