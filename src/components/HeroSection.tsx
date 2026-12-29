import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, Clock, MapPin } from "lucide-react";
import BlurText from "@/components/BlurText";
import Magnet from "@/components/Magnet";
import ShinyText from "@/components/ShinyText";
import { LunnarLogo } from "@/components/LunnarLogo";
import { BRAND } from "@/data/brandData";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const mainImageY = useTransform(scrollYProgress, [0, 1], [0, -45]);
  const sideCardY = useTransform(scrollYProgress, [0, 1], [0, -85]);
  const watermarkRotate = useTransform(scrollYProgress, [0, 1], [0, 14]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-screen pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden bg-espresso"
    >
      {/* Ambient warm roast glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[540px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(116,66,39,0.34),rgba(17,12,9,0)_70%)] blur-2xl"
      />

      {/* Giant Crescent Cat Watermark (authentic from Lunnar menu book) */}
      <motion.div
        aria-hidden="true"
        style={{ rotate: watermarkRotate }}
        className="pointer-events-none absolute -right-24 top-20 sm:top-10 w-[440px] sm:w-[620px] text-cream/[0.03] select-none"
      >
        <LunnarLogo variant="mark" className="w-full h-auto" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left editorial column */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cream/[0.06] border border-cream/12 text-xs text-cream/80"
            >
              <MapPin className="w-3.5 h-3.5 text-caramel shrink-0" />
              <span>Jl. Gelora Indah I, Purwokerto</span>
            </motion.div>

            <div className="space-y-3">
              <h1>
                <BlurText
                  text="Sudut hangat untuk kopi, obrolan, dan malam panjang."
                  animateBy="words"
                  direction="bottom"
                  delay={45}
                  stepDuration={0.28}
                  trigger="load"
                  className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.06] tracking-[-0.03em] text-cream"
                />
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="font-serif italic text-xl sm:text-2xl text-caramel/95"
              >
                &ldquo;{BRAND.tagline}&rdquo;
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="text-sm sm:text-base text-cream/72 max-w-lg leading-relaxed"
            >
              Dari kopi signature dan meja kerja tenang di siang hari, hingga
              billiard, nobar, dan kebersamaan sampai pukul satu dini hari.
              Jelajahi seluruh menu Lunnar Social Space langsung dari sini.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <Magnet padding={40} magnetStrength={4}>
                <a
                  href="#menu"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-cream text-espresso font-semibold text-sm hover:bg-caramel transition-colors shadow-[0_10px_30px_rgba(200,147,98,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel"
                >
                  Lihat Menu Lengkap
                  <ArrowDown className="w-4 h-4" />
                </a>
              </Magnet>

              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-cream/20 text-cream/90 hover:border-caramel hover:text-caramel transition-colors text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel"
              >
                Reservasi Meja
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Grounded factual footer strip inside hero */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="pt-6 border-t border-cream/10 flex flex-wrap gap-x-8 gap-y-3 text-xs text-cream/65"
            >
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-caramel" />
                <span>Buka Setiap Hari, 11.00 – 01.00 WIB</span>
              </div>
              <div>
                <ShinyText
                  text="39 Minuman & 42 Makanan"
                  color="#c89362"
                  shineColor="#fff4e6"
                  speed={3.2}
                  className="font-medium"
                />
              </div>
            </motion.div>
          </div>

          {/* Right visual collage using authentic Drive assets */}
          <div className="lg:col-span-6 relative">
            <div className="relative grid grid-cols-12 gap-4 items-end">
              {/* Primary interior photo (4:5 aspect ratio matches original asset) */}
              <motion.figure
                style={{ y: mainImageY }}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="col-span-8 relative rounded-[28px] overflow-hidden border border-cream/12 shadow-[0_28px_70px_rgba(0,0,0,0.65)] aspect-[4/5] bg-espresso-soft"
              >
                <img
                  src="/assets/interior-sofa.jpg"
                  alt="Sudut sofa kulit hitam dan meja kayu di dalam Lunnar Social Space Purwokerto"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-espresso/85 via-espresso/30 to-transparent" />
                <figcaption className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-xs text-cream/90">
                  <span>Indoor Lounge</span>
                  <span className="text-cream/60">Lunnar Space</span>
                </figcaption>
              </motion.figure>

              {/* Stacked secondary editorial frames */}
              <motion.div
                style={{ y: sideCardY }}
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="col-span-4 flex flex-col gap-4 pb-6"
              >
                <figure className="relative rounded-2xl overflow-hidden border border-cream/12 shadow-xl aspect-[4/5] bg-espresso-soft">
                  <img
                    src="/assets/espresso-bar.jpg"
                    alt="Ekstraksi espresso dari mesin Rocket di bar Lunnar Social Space"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </figure>
                <figure className="relative rounded-2xl overflow-hidden border border-cream/12 shadow-xl aspect-[4/5] bg-espresso-soft">
                  <img
                    src="/assets/coffee-pour.jpg"
                    alt="Menuangkan shot espresso ke dalam es kopi signature Lunnar"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </figure>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
