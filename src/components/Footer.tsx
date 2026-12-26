import { Instagram, MessagesSquare } from 'lucide-react';
import { NAV_LINKS, SITE } from '@/data/site';
import { LogoMark } from '@/components/Logo';
import { WhatsAppGlyph } from '@/components/ui';

const SOCIALS = [
  { label: 'WhatsApp', href: SITE.whatsapp, icon: <WhatsAppGlyph className="h-4 w-4" /> },
  { label: 'Instagram', href: SITE.instagram, icon: <Instagram className="h-4 w-4" /> },
  { label: 'Discord', href: SITE.discord, icon: <MessagesSquare className="h-4 w-4" /> },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-950">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark className="w-36" />
              <div className="flex flex-col leading-none">
                <span className="font-display text-base font-bold tracking-[0.15em]">
                  DESI <span className="text-white/60">CLUTCH</span>
                </span>
                <span className="mt-1 font-mono text-[9px] tracking-[0.35em] text-white/40">PAID SCRIMS</span>
              </div>
            </div>
            <p className="mt-4 max-w-xs font-mono text-[10px] leading-relaxed tracking-[0.2em] text-white/40">
              {SITE.tagline}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[10px] tracking-[0.35em] text-white/40">QUICK LINKS</h4>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="font-display text-sm tracking-[0.12em] text-white/65 transition-colors hover:text-white"
                  >
                    {l.label.charAt(0) + l.label.slice(1).toLowerCase()}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] tracking-[0.35em] text-white/40">SOCIAL LINKS</h4>
            <ul className="mt-4 space-y-2.5">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 font-display text-sm tracking-[0.12em] text-white/65 transition-colors hover:text-white"
                  >
                    {s.icon}
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="font-mono text-[10px] tracking-[0.2em] text-white/35">
            © 2026 DESI CLUTCH. ALL RIGHTS RESERVED.
          </p>
          <p className="font-mono text-[10px] tracking-[0.2em] text-white/35">FREE FIRE COMPETITIVE COMMUNITY</p>
        </div>
      </div>
    </footer>
  );
}
