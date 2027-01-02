import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import ClickSpark from "@/components/ClickSpark";
import ScrollVelocity from "@/components/ScrollVelocity";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { MenuSection } from "@/components/MenuSection";
import { HighlightsSection } from "@/components/HighlightsSection";
import { VisitSection } from "@/components/VisitSection";

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  useEffect(() => {
    if (!introDone) return undefined;

    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [introDone]);

  return (
    <MotionConfig reducedMotion="user">
      <Preloader onComplete={handleIntroComplete} />

      <ClickSpark
        sparkColor="#c89362"
        sparkSize={11}
        sparkRadius={18}
        sparkCount={7}
        duration={420}
      >
        <motion.div
          initial={{ scale: 1.015 }}
          animate={{ scale: introDone ? 1 : 1.015 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="min-h-screen bg-espresso text-cream relative origin-top"
        >
          {/* Thin caramel reading progress indicator */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress }}
            className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-roast via-caramel to-cream origin-left z-[60] pointer-events-none"
          />

          <Navbar />

          <main>
            <HeroSection />

            {/* Kinetic typography ribbon reacting to scroll velocity */}
            <div className="py-5 bg-[#160F0B] border-y border-cream/10 overflow-hidden select-none">
              <ScrollVelocity
                texts={[
                  "Lunnar Coffee · Hazelwood Elixir · Mont Blanc Orange · Lunnar Billiard & Cafe ·",
                ]}
                velocity={42}
                className="font-display text-lg sm:text-2xl font-bold tracking-wide text-cream/25 px-3"
              />
            </div>

            <ExperienceSection />
            <MenuSection />
            <HighlightsSection />
          </main>

          <VisitSection />
        </motion.div>
      </ClickSpark>
    </MotionConfig>
  );
}
