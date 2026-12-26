import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Coins, Trophy, Users } from 'lucide-react';
import { ACHIEVEMENTS } from '@/data/site';
import { Reveal, SectionHeading } from '@/components/shared';

const ICONS = { users: Users, trophy: Trophy, coins: Coins } as const;

type Achievement = (typeof ACHIEVEMENTS)[number];

function AnimatedValue({ stat }: { stat: Achievement }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.7 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const start = performance.now();
    const duration = 1500;
    let frame = 0;

    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(stat.target * eased));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [isInView, stat.target]);

  const value = count === stat.target ? stat.valueLabel : `${stat.prefix}${count}${stat.suffix}`;

  return (
    <span ref={ref} className="bg-gradient-to-b from-white via-white to-white/45 bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-6xl">
      {value}
    </span>
  );
}

export function Achievements() {
  return (
    <section className="relative overflow-hidden border-y border-white/10 py-24 sm:py-28">
      <div className="absolute inset-0 bg-grid-fade bg-[size:56px_56px] opacity-35 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black,transparent)]" />
      <div className="absolute left-1/2 top-1/2 h-[360px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.04] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading kicker="// 01 — THE TRACK RECORD" title="OUR ACHIEVEMENTS" />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {ACHIEVEMENTS.map((stat, index) => {
            const Icon = ICONS[stat.icon];
            return (
              <Reveal key={stat.id} delay={index * 0.12}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="card-glow group relative flex h-full flex-col items-center overflow-hidden border border-white/15 bg-ink-900/75 px-6 py-8 text-center backdrop-blur-sm sm:px-8 sm:py-10"
                >
                  <span className="pointer-events-none absolute right-5 top-4 font-mono text-[10px] tracking-[0.3em] text-white/25">
                    0{index + 1}
                  </span>
                  <div className="mb-6 flex h-14 w-14 items-center justify-center border border-white/15 bg-white/[0.05] transition-all duration-500 group-hover:border-white/50 group-hover:bg-white group-hover:text-black">
                    <Icon className="h-6 w-6" />
                  </div>
                  <AnimatedValue stat={stat} />
                  <h3 className="mt-3 font-display text-sm font-bold tracking-[0.18em] text-white/85 sm:text-base">
                    {stat.title}
                  </h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/50">{stat.description}</p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
