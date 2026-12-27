import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { InvitationIntro } from '../components/InvitationIntro';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { OurStory } from '../components/OurStory';
import { FamilySection } from '../components/FamilySection';
import { WeddingEvents } from '../components/WeddingEvents';
import { Countdown } from '../components/Countdown';
import { VenueSection } from '../components/VenueSection';
import { RSVP } from '../components/RSVP';
import { Footer } from '../components/Footer';
import { MusicPlayer } from '../components/MusicPlayer';

gsap.registerPlugin(ScrollTrigger);

export const WeddingPage: React.FC = () => {
  const [introOpened, setIntroOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const pageRef = useRef<HTMLDivElement | null>(null);

  const handleOpenInvitation = () => {
    setIntroOpened(true);
    setIsMusicPlaying(true);
  };

  const handleToggleMusic = () => {
    setIsMusicPlaying((prev) => !prev);
  };

  // Prevent background scrolling and hide scrollbar while full-screen opening invitation is displayed
  useEffect(() => {
    if (!introOpened) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [introOpened]);

  // Subtle GPU-friendly GSAP ScrollTrigger reveals after invitation opens
  useEffect(() => {
    if (!introOpened || !pageRef.current) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const nodes = gsap.utils.toArray<HTMLElement>('.reveal-section');
      nodes.forEach((node) => {
        gsap.fromTo(
          node,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: node,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, [introOpened]);

  return (
    <div ref={pageRef} className="relative min-h-screen w-full overflow-x-clip bg-[#FFF9EF]">
      {/* Section 1: Cinematic Introduction */}
      <InvitationIntro
        isOpen={introOpened}
        onOpen={handleOpenInvitation}
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={handleToggleMusic}
      />

      {/* Persistent background wedding music controller (auto-starts strictly on user click) */}
      <MusicPlayer isPlaying={isMusicPlaying} onToggle={handleToggleMusic} />

      {/* Main Wedding Experience */}
      <Navbar />
      <main>
        <Hero />
        <OurStory />
        <FamilySection />
        <WeddingEvents />
        <Countdown />
        <VenueSection />
        <RSVP />
      </main>
      <Footer />
    </div>
  );
};
