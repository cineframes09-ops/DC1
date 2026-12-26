import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram, MessagesSquare } from 'lucide-react';
import { SITE } from '@/data/site';
import { Reveal, SectionHeading } from '@/components/shared';
import { WhatsAppGlyph } from '@/components/ui';



export function Socials() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading kicker="// 05 — THE COMMUNITY" title="CONNECT WITH DESI CLUTCH" />

        <div className="mt-14 grid gap-5 lg:grid-cols-5">
          {/* WhatsApp — primary, largest */}
          <Reveal className="lg:col-span-3" delay={0.05}>
            <motion.a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 250, damping: 20 }}
              className="group relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden border border-white/40 bg-white/[0.06] p-8 backdrop-blur-md sm:min-h-[320px] sm:p-10"
            >
              <div className="absolute inset-0 bg-grid-fade bg-[size:40px_40px] opacity-60 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_75%)]" />
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-[90px] transition-opacity duration-500 group-hover:opacity-100 opacity-60" />
              <span className="absolute inset-0 animate-pulse-glow" aria-hidden />

              <div className="relative flex items-start justify-between">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-black sm:h-20 sm:w-20">
                  <WhatsAppGlyph className="h-8 w-8 sm:h-10 sm:w-10" />
                </div>
                <span className="border border-white/25 bg-ink-950/60 px-3 py-1.5 font-mono text-[10px] tracking-[0.3em] text-white/70">
                  MAIN CHANNEL
                </span>
              </div>

              <div className="relative mt-10">
                <h3 className="font-display text-2xl font-bold tracking-wide sm:text-3xl">WHATSAPP</h3>
                <p className="mt-2 font-mono text-[11px] tracking-[0.3em] text-white/60">
                  JOIN OUR MAIN CHANNEL
                </p>
                <span className="mt-6 inline-flex items-center gap-2 border border-white/70 bg-white px-6 py-3 font-display text-xs font-bold tracking-[0.2em] text-black transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(255,255,255,0.45)]">
                  JOIN NOW
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </motion.a>
          </Reveal>

          <div className="grid gap-5 lg:col-span-2">
            {[
              {
                href: SITE.instagram,
                label: 'FOLLOW US ON INSTAGRAM',
                title: 'INSTAGRAM',
                icon: <Instagram className="h-7 w-7" />,
                delay: 0.15,
              },
              {
                href: SITE.discord,
                label: 'JOIN OUR DISCORD SERVER',
                title: 'DISCORD',
                icon: <MessagesSquare className="h-7 w-7" />,
                delay: 0.25,
              },
            ].map((card) => (
              <Reveal key={card.title} delay={card.delay}>
                <motion.a
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 250, damping: 20 }}
                  className="card-glow group flex items-center justify-between gap-4 border border-white/10 bg-ink-900/70 p-6 backdrop-blur-sm sm:p-7"
                >
                  <div className="flex items-center gap-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-white/15 bg-white/[0.05] transition-all duration-500 group-hover:bg-white group-hover:text-black">
                      {card.icon}
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold tracking-wide">{card.title}</h3>
                      <p className="mt-1 font-mono text-[10px] tracking-[0.22em] text-white/45">{card.label}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-white/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
                </motion.a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
