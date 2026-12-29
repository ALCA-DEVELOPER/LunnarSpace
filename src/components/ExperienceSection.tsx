import { motion } from "motion/react";
import { Coffee, Sparkles, Tv } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";

const PILLARS = [
  {
    title: "Kopi & Ruang WFC",
    hours: "11.00 – 18.00 WIB",
    description:
      "Meja kayu lega, sofa kulit empuk, dan racikan Lunnar Coffee hingga manual brew V60 untuk sesi kerja atau ngobrol santai tanpa terburu-buru.",
    image: "/assets/coffee-ritual.jpg",
    alt: "Ritual menuang kopi di Lunnar Social Space",
    icon: Coffee,
    spotlight: "rgba(200, 147, 98, 0.22)" as const,
  },
  {
    title: "Lunnar Billiard & Cafe",
    hours: "Terintegrasi Satu Kawasan",
    description:
      "Main biliar sambil menikmati snack sharing dan minuman segar. Tempat pas untuk kumpul komunitas, mabar selepas kuliah, atau melepas penat malam hari.",
    image: "/assets/collage-escape.jpg",
    alt: "Kolase suasana Daily Escape Lunnar Social Space",
    icon: Sparkles,
    spotlight: "rgba(180, 114, 72, 0.22)" as const,
  },
  {
    title: "Nobar & Nighttime Thrills",
    hours: "Sore – 01.00 WIB",
    description:
      "Dari layar nobar pertandingan besar hingga malam bertema musik dan DJ set—pencahayaan temaram hangat yang membuat malam Purwokerto terasa hidup.",
    image: "/assets/interior-blinds.jpg",
    alt: "Nuansa cahaya jendela moody di Lunnar Social Space",
    icon: Tv,
    spotlight: "rgba(196, 36, 41, 0.20)" as const,
  },
];

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative py-20 sm:py-28 bg-[#150E0B] border-t border-cream/8"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-7 space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-cream leading-[1.1]">
              Satu tempat, ritme berbeda dari siang ke malam.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-cream/68 leading-relaxed">
              Lunnar dirancang untuk mengikuti suasana harimu—tenang saat fokus
              dengan laptop di siang hari, lalu hangat dan seru saat beralih ke
              meja billiard atau nobar bersama teman.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <SpotlightCard
                  spotlightColor={pillar.spotlight}
                  className="h-full !rounded-[26px] !border-cream/10 !bg-[#1A120E] !p-4 flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative rounded-[18px] overflow-hidden aspect-[4/5] mb-5 bg-espresso">
                      <img
                        src={pillar.image}
                        alt={pillar.alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-espresso/85 via-espresso/30 to-transparent"
                      />
                      <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-espresso/82 backdrop-blur-md border border-cream/15 text-[11px] font-medium text-cream/95">
                        <Icon className="w-3.5 h-3.5 text-caramel" />
                        <span>{pillar.hours}</span>
                      </div>
                    </div>

                    <div className="px-2 pb-2 space-y-2.5">
                      <h3 className="font-display text-xl font-bold text-cream">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-cream/68 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
