import { useEffect, useState, type MouseEvent } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight, Expand, Ticket, X } from "lucide-react";
import { LunnarLogo } from "@/components/LunnarLogo";
import { BRAND } from "@/data/brandData";

interface HighlightItem {
  id: string;
  title: string;
  subtitle: string;
  priceTag: string;
  image: string;
}

const BUNDLING_HIGHLIGHTS: HighlightItem[] = [
  {
    id: "combo-1",
    title: "Double Creamy Combo",
    subtitle: "Mac n Cheese × Butterscotch Sea Salt",
    priceTag: "50K",
    image: "/assets/bundling-1.jpg",
  },
  {
    id: "combo-2",
    title: "Montblanc Pasta Match",
    subtitle: "Spaghetti Bolognese / Carbonara × Mont Blanc Orange",
    priceTag: "50K",
    image: "/assets/bundling-2.jpg",
  },
  {
    id: "combo-3",
    title: "Signature Pasta Set",
    subtitle: "Spaghetti Pilihan × Minuman Signature",
    priceTag: "50K",
    image: "/assets/bundling-3.jpg",
  },
  {
    id: "combo-4",
    title: "Lunnar Circle Pack",
    subtitle: "Mix Platter × 3 Lunnar Coffee",
    priceTag: "110K",
    image: "/assets/bundling-4.jpg",
  },
];

function InteractiveBilliardVoucher() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 220,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 220,
    damping: 24,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      className="relative [perspective:1100px]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative rounded-[28px] overflow-hidden bg-gradient-to-br from-[#F4EFE6] via-[#EAE3D7] to-[#DFD5C5] text-[#1A120D] p-7 sm:p-9 shadow-[0_30px_80px_rgba(0,0,0,0.55)] border border-white/50"
      >
        {/* Subtle decorative notches like a real gift voucher */}
        <div
          aria-hidden="true"
          className="absolute -left-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#110C09]"
        />
        <div
          aria-hidden="true"
          className="absolute -right-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#110C09]"
        />

        <div className="flex items-center justify-between gap-4 pb-6 border-b border-dashed border-[#1A120D]/20">
          <div className="flex items-center gap-2.5">
            <LunnarLogo variant="mark" className="h-7 w-7 text-[#1A120D]" />
            <div className="leading-none">
              <span className="block font-display font-bold text-xs tracking-[0.14em]">
                LUNNAR
              </span>
              <span className="block text-[9px] tracking-[0.2em] opacity-65 mt-0.5">
                BILLIARD &amp; CAFE
              </span>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A120D] text-[#F4EFE6] text-[11px] font-semibold">
            <Ticket className="w-3.5 h-3.5 text-caramel" />
            Perks &amp; Promo
          </span>
        </div>

        <div className="py-7 space-y-3">
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.02]">
            1 Hour Free Billiard
          </h3>
          <p className="text-sm sm:text-base text-[#1A120D]/75 max-w-md leading-relaxed">
            Nikmati pengalaman lengkap di satu kawasan: bersantai di Lunnar
            Social Space lalu lanjutkan permainan di meja Lunnar Billiard &amp;
            Cafe.
          </p>
        </div>

        <div className="pt-5 border-t border-dashed border-[#1A120D]/20 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div>
            <span className="block opacity-60">Syarat Promo Berkala</span>
            <span className="font-semibold">
              Cek periode aktif di kasir atau Instagram kami
            </span>
          </div>
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#4F2E1E] text-[#F4EFE6] font-semibold hover:bg-[#1A120D] transition-colors"
          >
            Info Promo IG
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export function HighlightsSection() {
  const [preview, setPreview] = useState<HighlightItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="highlights"
      className="relative py-20 sm:py-28 bg-espresso text-cream border-t border-cream/8"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 space-y-20">
        {/* Bundling & Visual Highlights Grid */}
        <div className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] leading-[1.08]">
                Pasangan favorit di meja Lunnar.
              </h2>
              <p className="text-sm sm:text-base text-cream/68">
                Cuplikan paket pairing dan momen sajian dari dapur &amp; bar kami.
                Klik kartu untuk melihat tampilan penuh.
              </p>
            </div>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-caramel hover:text-cream transition-colors self-start md:self-end"
            >
              Lihat update di {BRAND.instagramHandle}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BUNDLING_HIGHLIGHTS.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setPreview(item)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className="group text-left rounded-[24px] overflow-hidden bg-[#18110D] border border-cream/10 hover:border-caramel/45 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-espresso-soft">
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.subtitle}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 right-3 p-2 rounded-full bg-espresso/70 backdrop-blur-md text-cream opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="p-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-base text-cream">
                      {item.title}
                    </h3>
                    <p className="text-xs text-cream/62 mt-0.5 leading-snug">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="font-display font-bold text-sm text-caramel tabular-nums shrink-0">
                    {item.priceTag}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Billiard & Night Vibes Split Feature */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-6 border-t border-cream/10">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-crimson/15 border border-crimson/35 text-xs font-medium text-[#ff8b8e]">
              Lunnar Billiard &amp; Night Sessions
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.1]">
              Nongkrong selesai? Lanjut ke meja billiard.
            </h2>
            <p className="text-sm sm:text-base text-cream/70 leading-relaxed">
              Lunnar Social Space terhubung langsung dengan arena{" "}
              <strong className="text-cream font-semibold">
                Lunnar Billiard &amp; Cafe
              </strong>
              . Mulai dari promo voucher billiard berkala, nobar pertandingan
              besar, hingga malam musik bersama DJ tamu.
            </p>
            <p className="text-xs text-cream/50">
              Arahkan kursor pada kartu voucher di samping untuk melihat efek
              interaktifnya.
            </p>
          </div>

          <div className="lg:col-span-7">
            <InteractiveBilliardVoucher />
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Highlight Poster */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreview(null)}
            className="fixed inset-0 z-50 bg-black/82 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={preview.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ type: "spring", bounce: 0.18, duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full rounded-3xl overflow-hidden bg-[#18110D] border border-cream/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setPreview(null)}
                aria-label="Tutup tampilan gambar"
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-espresso/80 text-cream hover:bg-cream hover:text-espresso transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={preview.image}
                alt={preview.title}
                className="w-full h-auto max-h-[78vh] object-contain bg-espresso"
              />
              <div className="p-5 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-lg text-cream">
                    {preview.title}
                  </h3>
                  <p className="text-xs text-cream/65 mt-0.5">
                    {preview.subtitle}
                  </p>
                </div>
                <span className="font-display font-bold text-lg text-caramel tabular-nums">
                  {preview.priceTag}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
