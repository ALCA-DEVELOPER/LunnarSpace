import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { LunnarLogo } from "@/components/LunnarLogo";
import { BRAND } from "@/data/brandData";

const NAV_LINKS = [
  { label: "Suasana", href: "#experience" },
  { label: "Menu", href: "#menu" },
  { label: "Highlights", href: "#highlights" },
  { label: "Lokasi", href: "#visit" },
];

function checkIsOpenWIB(): boolean {
  try {
    const wibHour = Number(
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        hour12: false,
      }).format(new Date())
    );
    return wibHour >= 11 || wibHour < 1;
  } catch {
    return true;
  }
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(() => checkIsOpenWIB());

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const interval = window.setInterval(() => setIsOpenNow(checkIsOpenWIB()), 60_000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Navigasi utama"
        className={`pointer-events-auto mx-auto max-w-6xl rounded-full transition-colors duration-300 ${
          scrolled
            ? "bg-[#150E0B]/88 backdrop-blur-xl border border-[#F2ECE4]/12 shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            : "bg-[#150E0B]/45 backdrop-blur-md border border-[#F2ECE4]/8"
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 h-16">
          <a
            href="#top"
            className="flex items-center gap-3 text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel rounded-lg"
            aria-label="Lunnar Social Space Beranda"
          >
            <LunnarLogo variant="mark" className="h-7 w-7 text-cream" />
            <div className="leading-none">
              <span className="block font-display text-sm font-bold tracking-[0.14em]">
                LUNNAR
              </span>
              <span className="block text-[10px] tracking-[0.22em] text-cream/60 mt-0.5">
                SOCIAL SPACE
              </span>
            </div>
          </a>

          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="px-4 py-2 rounded-full text-sm text-cream/78 hover:text-cream hover:bg-cream/8 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <span className="inline-flex items-center gap-2 text-xs text-cream/70 px-3 py-1.5 rounded-full bg-cream/6 border border-cream/10">
              <span
                className={`h-2 w-2 rounded-full ${
                  isOpenNow
                    ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]"
                    : "bg-amber-400"
                }`}
              />
              {isOpenNow ? "Buka sampai 01.00" : "Buka 11.00 WIB"}
            </span>

            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-cream text-espresso text-xs font-semibold hover:bg-caramel hover:text-espresso transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel"
            >
              Reservasi
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full text-cream hover:bg-cream/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto md:hidden mt-2 mx-auto max-w-6xl rounded-3xl bg-[#18100C]/96 backdrop-blur-xl border border-cream/12 p-5 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-2xl text-base font-medium text-cream/90 hover:bg-cream/8 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-cream/10 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs text-cream/70">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isOpenNow ? "bg-emerald-400" : "bg-amber-400"
                  }`}
                />
                {BRAND.hoursLabel}
              </span>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-cream text-espresso text-xs font-semibold"
              >
                Reservasi
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
