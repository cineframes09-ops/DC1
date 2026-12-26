import { HeartHandshake, ShieldCheck, Timer, Trophy } from 'lucide-react';
import { WHY_CHOOSE } from '@/data/site';
import { Reveal, SectionHeading } from '@/components/shared';

const ICONS = {
  'shield-check': ShieldCheck,
  timer: Timer,
  'heart-handshake': HeartHandshake,
  trophy: Trophy,
} as const;

export function WhyChoose() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute left-[-10%] bottom-0 h-[360px] w-[480px] rounded-full bg-white/[0.03] blur-[120px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading kicker="// 04 — THE EDGE" title="WHY CHOOSE DESI CLUTCH" />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE.map((f, i) => {
            const Icon = ICONS[f.icon];
            return (
              <Reveal key={f.title} delay={i * 0.1}>
                <div className="card-glow group relative h-full overflow-hidden border border-white/10 bg-ink-900/70 p-7">
                  <span
                    aria-hidden
                    className="text-outline pointer-events-none absolute -bottom-4 right-2 font-display text-7xl font-bold select-none"
                  >
                    0{i + 1}
                  </span>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center border border-white/15 bg-white/[0.05] transition-all duration-500 group-hover:bg-white group-hover:text-black">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold tracking-wide">{f.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/50">{f.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
