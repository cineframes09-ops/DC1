import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Achievements } from '@/components/Achievements';
import { Marquee } from '@/components/Marquee';
import { About } from '@/components/About';
import { Scrims } from '@/components/Scrims';
import { LobbyInfo } from '@/components/LobbyInfo';
import { WhyChoose } from '@/components/WhyChoose';
import { Socials } from '@/components/Socials';
import { Owner } from '@/components/Owner';
import { Footer } from '@/components/Footer';
import { Loader } from '@/components/Loader';
import { BackToTop } from '@/components/BackToTop';

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink-950 text-white">
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <Achievements />
        <Marquee />
        <About />
        <Scrims />
        <LobbyInfo />
        <WhyChoose />
        <Socials />
        <Owner />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
