import { useEffect, useRef, useState } from 'react';

interface Particle {
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
}

function seeded(i: number) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function makeParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    left: seeded(i) * 100,
    top: seeded(i + 100) * 100,
    size: 1.5 + seeded(i + 200) * 2.5,
    duration: 6 + seeded(i + 300) * 8,
    delay: seeded(i + 400) * 6,
    drift: (seeded(i + 500) - 0.5) * 40,
  }));
}

export function Particles({ count = 36, className }: { count?: number; className?: string }) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current && !ref.current.style.getPropertyValue('--p')) setParticles(makeParticles(count));
  }, [count]);

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            opacity: 0.15 + seeded(i + 600) * 0.4,
            animation: `floatSlow ${p.duration}s ease-in-out ${p.delay}s infinite`,
            ['--tw-translate-x' as string]: `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
