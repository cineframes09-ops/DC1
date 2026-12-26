import { motion } from 'framer-motion';
import { Phone, ShieldCheck, Sparkles } from 'lucide-react';
import { SITE } from '@/data/site';
import { LogoMark } from '@/components/Logo';
import { Reveal, SectionHeading } from '@/components/shared';

export function Owner() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute left-1/2 top-1/2 h-[380px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.04] blur-[130px]" />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading kicker="// 06 — THE MIND BEHIND THE LOBBY" title="MEET THE OWNER" />

        <Reveal delay={0.15} className="mt-14">
          <div className="clip-notch relative border border-white/15 bg-ink-900/80 p-8 backdrop-blur-md sm:p-12">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />

            <div className="flex flex-col items-center gap-8 text-center sm:flex-row sm:items-start sm:text-left">
              <motion.div
                whileHover={{ scale: 1.04 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                className="relative shrink-0"
              >
                <div className="absolute -inset-4 rounded-full bg-white/10 blur-2xl" />
                <LogoMark className="relative w-56 shadow-[0_0_44px_rgba(255,255,255,0.22)]" />
              </motion.div>

              <div className="flex-1">
                <span className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] tracking-[0.3em] text-white/60">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  OWNER
                </span>
                <h3 className="mt-4 font-display text-3xl font-bold tracking-wide sm:text-4xl">
                  {SITE.owner}
                </h3>
                <p className="mt-2 flex items-center justify-center gap-2 font-mono text-[11px] tracking-[0.3em] text-white/50 sm:justify-start">
                  <Sparkles className="h-3.5 w-3.5" />
                  BRAND: {SITE.brand}
                </p>

                <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row">
                  <motion.a
                    href={SITE.phoneHref}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 16 }}
                    className="inline-flex items-center gap-3 border border-white/60 bg-white px-7 py-3.5 font-display text-sm font-bold tracking-[0.15em] text-black transition-shadow duration-300 hover:shadow-[0_0_32px_rgba(255,255,255,0.35)]"
                  >
                    <Phone className="h-4 w-4" />
                    CALL {SITE.phoneDisplay}
                  </motion.a>
                  <a
                    href={SITE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/20 px-7 py-3.5 font-display text-sm font-bold tracking-[0.15em] text-white/80 transition-all duration-300 hover:border-white hover:text-white"
                  >
                    WHATSAPP CHANNEL
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
