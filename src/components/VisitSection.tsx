import { ArrowUpRight, Clock, Instagram, MapPin, MessageCircle } from "lucide-react";
import Magnet from "@/components/Magnet";
import { LunnarLogo } from "@/components/LunnarLogo";
import { BRAND } from "@/data/brandData";

export function VisitSection() {
  return (
    <footer
      id="visit"
      className="relative bg-[#0D0907] text-cream border-t border-cream/10 pt-20 pb-12 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-12 pb-16 border-b border-cream/10">
          {/* Left brand CTA */}
          <div className="lg:col-span-6 space-y-6">
            <LunnarLogo variant="full" className="h-14 w-auto text-cream" />
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.1] max-w-md">
              Mampir untuk secangkir kopi, betah sampai larut malam.
            </h2>
            <p className="text-sm sm:text-base text-cream/65 max-w-md leading-relaxed">
              Datang langsung tanpa ribet atau amankan meja lebih dulu lewat
              WhatsApp untuk rombongan, nobar, dan akhir pekan.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Magnet padding={36} magnetStrength={4}>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-cream text-espresso text-sm font-semibold hover:bg-caramel transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Reservasi WhatsApp
                </a>
              </Magnet>
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-cream/20 text-cream/90 hover:border-caramel hover:text-caramel transition-colors text-sm font-medium"
              >
                Petunjuk Arah
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right practical visit cards */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4 self-end">
            <div className="rounded-3xl bg-[#16100C] border border-cream/10 p-6 space-y-3">
              <MapPin className="w-5 h-5 text-caramel" />
              <h3 className="font-display font-bold text-base">Alamat</h3>
              <p className="text-sm text-cream/70 leading-relaxed">
                {BRAND.address}
                <br />
                {BRAND.city}
              </p>
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-caramel hover:text-cream transition-colors pt-1"
              >
                Buka Google Maps
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="rounded-3xl bg-[#16100C] border border-cream/10 p-6 space-y-3">
              <Clock className="w-5 h-5 text-caramel" />
              <h3 className="font-display font-bold text-base">Jam Buka</h3>
              <p className="text-sm text-cream/70 leading-relaxed">
                Setiap Hari (Senin – Minggu)
                <br />
                <strong className="text-cream font-semibold">
                  11.00 – 01.00 WIB
                </strong>
              </p>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-caramel hover:text-cream transition-colors pt-1"
              >
                <Instagram className="w-3.5 h-3.5" />
                {BRAND.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/48">
          <p>© {new Date().getFullYear()} Lunnar Social Space Purwokerto.</p>
          <p>Web Showcase &amp; Digital Menu — Tanpa Transaksi Online</p>
        </div>
      </div>
    </footer>
  );
}
