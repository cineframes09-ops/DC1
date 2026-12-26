import { motion } from 'framer-motion';
import { ArrowDown, ChevronRight } from 'lucide-react';
import { SITE } from '@/data/site';
import { LogoMark } from '@/components/Logo';
import { Particles } from '@/components/Particles';
import { WhatsAppGlyph } from '@/components/ui';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid-fade bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,black,transparent)]" />
      <motion.div
        aria-hidden
        className="absolute -top-32 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-white/[0.06] blur-[140px]"
        animate={{ opacity: [0.5, 0.9, 0.5], scale: [1, 1.08, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="absolute bottom-0 right-[-10%] h-[380px] w-[560px] rounded-full bg-white/[0.04] blur-[120px]"
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <Particles count={40} className="absolute inset-0" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 pt-24 pb-20 text-center sm:px-6"
      >
        <motion.div variants={item} className="relative mb-8">
          <div className="absolute -inset-6 rounded-full bg-white/10 blur-3xl" />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            <LogoMark className="w-64 shadow-[0_0_60px_rgba(255,255,255,0.25)] sm:w-72" />
          </motion.div>
          <motion.div
            aria-hidden
            className="absolute -inset-3 border border-white/20 clip-notch"
            animate={{ rotate: [0, 1.5, 0, -1.5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>

        <motion.p
          variants={item}
          className="mb-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.4em] text-white/50"
        >
          <span className="h-px w-8 bg-white/30" />
          FREE FIRE PAID SCRIMS
          <span className="h-px w-8 bg-white/30" />
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display text-[13vw] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
        >
          WELCOME TO
          <span className="block bg-gradient-to-b from-white via-white to-white/40 bg-clip-text text-transparent">
            DESI CLUTCH
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-5 font-mono text-xs tracking-[0.3em] text-white/70 sm:text-sm"
        >
          DOMINATE THE LOBBY. OWN THE CLUTCH.
        </motion.p>

        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-sm leading-relaxed text-white/55 sm:text-base"
        >
          India's competitive Free Fire scrims community. Experience intense battles, competitive
          lobbies and a community built for champions.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-col items-center gap-4">
          <motion.a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-4 rounded-full border border-white/70 bg-white px-8 py-5 font-display text-base font-bold tracking-[0.12em] text-black sm:px-12 sm:text-lg"
            whileHover={{ scale: 1.045 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 16 }}
          >
            <span className="absolute inset-0 rounded-full animate-pulse-glow" aria-hidden />
            <WhatsAppGlyph className="h-6 w-6 sm:h-7 sm:w-7" />
            <span className="text-left leading-tight">
              <span className="block text-[9px] font-medium tracking-[0.3em] text-black/60">
                JOIN THE COMMUNITY
              </span>
              JOIN OUR WHATSAPP CHANNEL
            </span>
            <ChevronRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
          </motion.a>

          <a
            href="#scrims"
            className="group flex items-center gap-2 py-2 font-mono text-[11px] tracking-[0.3em] text-white/50 transition-colors hover:text-white"
          >
            EXPLORE SCRIMS
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.4, delay: 1, ease: 'easeOut' }}
      />
    </section>
  );
}
