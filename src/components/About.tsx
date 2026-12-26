import { motion } from 'framer-motion';
import { Flag, Handshake, Swords, Trophy } from 'lucide-react';
import { Particles } from '@/components/Particles';
import { LogoMark } from '@/components/Logo';
import { Reveal, SectionHeading } from '@/components/shared';

const VALUES = [
  { icon: Swords, label: 'FAIR GAMEPLAY' },
  { icon: Handshake, label: 'DISCIPLINE' },
  { icon: Flag, label: 'TEAMWORK' },
  { icon: Trophy, label: 'CHAMPIONS' },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute left-[-15%] top-1/3 h-[400px] w-[500px] rounded-full bg-white/[0.03] blur-[130px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading kicker="// 01 — WHO WE ARE" title="WHO WE ARE" />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="clip-notch relative border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm sm:p-12">
                <Particles count={14} className="absolute inset-0 overflow-hidden" />
                <div className="relative flex flex-col items-center text-center">
                  <LogoMark className="w-52 animate-float-slow shadow-[0_0_50px_rgba(255,255,255,0.2)] sm:w-60" />
                  <p className="mt-6 font-display text-2xl font-bold tracking-[0.15em]">DESI CLUTCH</p>
                  <p className="mt-2 font-mono text-[10px] tracking-[0.4em] text-white/40">
                    PAID SCRIMS COMMUNITY
                  </p>
                  <div className="mt-8 grid w-full grid-cols-2 gap-3">
                    {VALUES.map(({ icon: Icon, label }) => (
                      <div
                        key={label}
                        className="card-glow flex items-center gap-2.5 border border-white/10 bg-ink-900/80 px-3.5 py-3"
                      >
                        <Icon className="h-4 w-4 shrink-0 text-white/70" />
                        <span className="font-mono text-[10px] tracking-[0.2em] text-white/80">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div aria-hidden className="absolute -bottom-3 -right-3 -z-10 h-full w-full border border-white/10" />
            </div>
          </Reveal>

          <div className="space-y-6">
            {[
              'DESI CLUTCH is a competitive Free Fire scrims community created for players who love intense competition, teamwork and skill-based gameplay.',
              'Our goal is to provide an exciting platform where players can participate in competitive paid scrims, showcase their skills, challenge strong teams and experience the thrill of the battlefield.',
              "We believe in fair gameplay, discipline, teamwork and building a powerful gaming community.",
            ].map((text, i) => (
              <Reveal key={i} delay={0.1 + i * 0.12}>
                <p className="border-l-2 border-white/20 pl-5 text-sm leading-relaxed text-white/65 sm:text-base">
                  {text}
                </p>
              </Reveal>
            ))}
            <Reveal delay={0.45}>
              <motion.p
                className="mt-2 font-display text-xl font-bold tracking-wide sm:text-2xl"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                JOIN DESI CLUTCH AND <span className="text-white/50">PROVE YOUR SKILLS IN THE LOBBY.</span>
              </motion.p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
