import { motion } from 'framer-motion';
import { ArrowUpRight, DoorOpen, Flame, Target, Trophy } from 'lucide-react';
import { SCRIMS, SITE } from '@/data/site';
import { Reveal, SectionHeading } from '@/components/shared';

const ICONS = {
  flame: Flame,
  target: Target,
  door: DoorOpen,
  trophy: Trophy,
} as const;

export function Scrims() {
  return (
    <section id="scrims" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="absolute right-[-10%] top-0 h-[400px] w-[500px] rounded-full bg-white/[0.03] blur-[130px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading kicker="// 02 — GAME MODES" title="ENTER THE BATTLE" />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {SCRIMS.map((scrim, i) => {
            const Icon = ICONS[scrim.icon];
            return (
              <Reveal key={scrim.id} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="card-glow group relative flex h-full flex-col border border-white/10 bg-ink-900/70 p-7 backdrop-blur-sm"
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <span className="absolute right-5 top-5 font-mono text-[10px] tracking-[0.3em] text-white/25">
                    0{i + 1}
                  </span>

                  <div className="clip-notch-sm mb-6 flex h-14 w-14 items-center justify-center border border-white/15 bg-white/[0.05] transition-all duration-500 group-hover:border-white/50 group-hover:bg-white group-hover:text-black">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="font-display text-lg font-bold tracking-wide">{scrim.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-white/50">{scrim.description}</p>

                  <a
                    href={SITE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center justify-between border border-white/15 px-4 py-3 font-mono text-[11px] font-bold tracking-[0.25em] transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
                  >
                    JOIN NOW
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2} className="mt-10 text-center">
          <p className="font-mono text-[11px] tracking-[0.25em] text-white/40">
            SLOT DETAILS, ENTRY FEES AND TIMINGS ARE ANNOUNCED ON OUR WHATSAPP CHANNEL
          </p>
        </Reveal>
      </div>
    </section>
  );
}
