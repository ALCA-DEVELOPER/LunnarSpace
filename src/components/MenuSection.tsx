import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Sparkles,
  Coffee,
  UtensilsCrossed,
  X,
  Star,
} from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  formatMenuPrice,
  type MenuDivision,
  type MenuItem,
} from "@/data/menuData";
import { BRAND } from "@/data/brandData";
import { LunnarLogo } from "@/components/LunnarLogo";

type QuickFilter = "all" | "signature" | "popular" | "under25";

const QUICK_FILTERS: { id: QuickFilter; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "signature", label: "Signature Lunnar" },
  { id: "popular", label: "Favorit" },
  { id: "under25", label: "≤ 25K" },
];

export function MenuSection() {
  const [division, setDivision] = useState<MenuDivision>("beverages");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [quickFilter, setQuickFilter] = useState<QuickFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const isFood = division === "food";

  const categoriesForDivision = useMemo(
    () => MENU_CATEGORIES.filter((cat) => cat.division === division),
    [division]
  );

  const beverageCount = useMemo(
    () => MENU_ITEMS.filter((i) => i.division === "beverages").length,
    []
  );
  const foodCount = useMemo(
    () => MENU_ITEMS.filter((i) => i.division === "food").length,
    []
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // When searching, search across all 81 items so users never hit a dead end
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (!normalizedQuery && item.division !== division) return false;
      if (!normalizedQuery && activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }
      if (quickFilter === "signature" && !item.signature) return false;
      if (quickFilter === "popular" && !item.popular && !item.signature) return false;
      if (quickFilter === "under25" && item.price > 25) return false;

      if (normalizedQuery) {
        const haystack = `${item.name} ${item.category} ${item.subCategory ?? ""} ${item.note ?? ""}`.toLowerCase();
        return haystack.includes(normalizedQuery);
      }
      return true;
    });
  }, [division, activeCategory, quickFilter, normalizedQuery]);

  // Group filtered items by category -> subCategory
  const groupedMenu = useMemo(() => {
    const categoryOrder = normalizedQuery
      ? MENU_CATEGORIES
      : categoriesForDivision;

    return categoryOrder
      .map((catMeta) => {
        const itemsInCat = filteredItems.filter((i) => i.category === catMeta.id);
        if (itemsInCat.length === 0) return null;

        const subGroups: { title: string | null; items: MenuItem[] }[] = [];
        for (const item of itemsInCat) {
          const subTitle = item.subCategory ?? null;
          let group = subGroups.find((g) => g.title === subTitle);
          if (!group) {
            group = { title: subTitle, items: [] };
            subGroups.push(group);
          }
          group.items.push(item);
        }

        return {
          meta: catMeta,
          subGroups,
          count: itemsInCat.length,
        };
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  }, [filteredItems, categoriesForDivision, normalizedQuery]);

  const handleDivisionChange = (next: MenuDivision) => {
    setDivision(next);
    setActiveCategory("all");
    if (searchQuery) setSearchQuery("");
  };

  return (
    <section
      id="menu"
      className={`relative py-20 sm:py-28 transition-colors duration-700 ease-out overflow-hidden ${
        isFood
          ? "bg-[#EAE8E5] text-[#4A2715]"
          : "bg-[#4A2D1E] text-[#F2ECE4]"
      }`}
    >
      {/* Subtle tonal gradient matching the original Lunnar PDF menu book */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          isFood
            ? "bg-[radial-gradient(circle_at_85%_15%,rgba(95,51,30,0.06),transparent_55%)]"
            : "bg-[radial-gradient(circle_at_25%_10%,rgba(200,147,98,0.22),transparent_55%),radial-gradient(circle_at_85%_85%,rgba(17,12,9,0.55),transparent_65%)]"
        }`}
      />

      {/* Giant Crescent Cat Watermark (mirrors original menu covers) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-24 top-16 w-[480px] sm:w-[680px] select-none transition-colors duration-700 ${
          isFood ? "text-[#4A2715]/[0.05]" : "text-[#F2ECE4]/[0.05]"
        }`}
      >
        <LunnarLogo variant="mark" className="w-full h-auto" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        {/* Header & Dual-Theme Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-current/15">
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-3">
              <LunnarLogo variant="mark" className="h-7 w-7 opacity-90" />
              <span className="text-xs font-medium tracking-[0.18em] opacity-75">
                Digital Menu · Read-Only Showcase
              </span>
            </div>
            <AnimatePresence mode="wait">
              <motion.h2
                key={isFood ? "food-heading" : "bev-heading"}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] leading-[0.98]"
              >
                {isFood ? "Food Menu" : "Beverages Menu"}
              </motion.h2>
            </AnimatePresence>
            <p className="text-sm sm:text-base opacity-75 leading-relaxed">
              {isFood
                ? "Dari main course hangat, rice bowl, pasta, hingga snack sharing dan dessert manis."
                : "Racikan kopi signature Lunnar, manual brew V60, mocktail segar, hingga milk-based non-coffee."}
            </p>
          </div>

          {/* Beverages <-> Food Spring Toggle */}
          <div
            role="tablist"
            aria-label="Pilih divisi menu"
            className={`inline-flex p-1.5 rounded-full border self-start lg:self-end ${
              isFood
                ? "bg-[#4A2715]/8 border-[#4A2715]/15"
                : "bg-[#110C09]/35 border-[#F2ECE4]/15"
            }`}
          >
            <button
              type="button"
              role="tab"
              aria-selected={!isFood}
              onClick={() => handleDivisionChange("beverages")}
              className={`relative px-5 sm:px-6 py-3 rounded-full text-sm font-semibold transition-colors flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel ${
                !isFood
                  ? "text-espresso"
                  : "text-[#4A2715]/75 hover:text-[#4A2715]"
              }`}
            >
              {!isFood && (
                <motion.span
                  layoutId="division-pill"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
                  className="absolute inset-0 rounded-full bg-[#F2ECE4] shadow-md"
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <Coffee className="w-4 h-4" />
                Beverages
                <span className="text-xs opacity-65 tabular-nums">({beverageCount})</span>
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={isFood}
              onClick={() => handleDivisionChange("food")}
              className={`relative px-5 sm:px-6 py-3 rounded-full text-sm font-semibold transition-colors flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel ${
                isFood
                  ? "text-[#F2ECE4]"
                  : "text-[#F2ECE4]/75 hover:text-[#F2ECE4]"
              }`}
            >
              {isFood && (
                <motion.span
                  layoutId="division-pill"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
                  className="absolute inset-0 rounded-full bg-[#4A2715] shadow-md"
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <UtensilsCrossed className="w-4 h-4" />
                Food
                <span className="text-xs opacity-75 tabular-nums">({foodCount})</span>
              </span>
            </button>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="py-7 space-y-5">
          <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
            {/* Search Box */}
            <div className="relative w-full md:max-w-sm">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 opacity-55 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari menu (matcha, nasi, churros)..."
                aria-label="Cari menu Lunnar Social Space"
                className={`w-full pl-11 pr-10 py-3 rounded-full text-sm border transition-colors focus:outline-none focus:ring-2 focus:ring-caramel ${
                  isFood
                    ? "bg-white/75 border-[#4A2715]/18 text-[#4A2715] placeholder:text-[#4A2715]/45"
                    : "bg-[#160E0A]/45 border-[#F2ECE4]/18 text-[#F2ECE4] placeholder:text-[#F2ECE4]/45"
                }`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Hapus pencarian"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-current/10"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Quick Taste / Mood Filters */}
            <div className="flex flex-wrap items-center gap-2">
              {QUICK_FILTERS.map((f) => {
                const active = quickFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setQuickFilter(f.id)}
                    className={`px-3.5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                      active
                        ? isFood
                          ? "bg-[#4A2715] text-[#F2ECE4] border-[#4A2715]"
                          : "bg-[#C89362] text-[#110C09] border-[#C89362]"
                        : isFood
                          ? "border-[#4A2715]/18 text-[#4A2715]/75 hover:border-[#4A2715]/45"
                          : "border-[#F2ECE4]/18 text-[#F2ECE4]/75 hover:border-[#F2ECE4]/45"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category Pills (hidden only when global search is active) */}
          {!normalizedQuery && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`relative shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  activeCategory === "all"
                    ? isFood
                      ? "text-[#F2ECE4]"
                      : "text-espresso"
                    : "opacity-70 hover:opacity-100"
                }`}
              >
                {activeCategory === "all" && (
                  <motion.span
                    layoutId={`cat-pill-${division}`}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                    className={`absolute inset-0 rounded-full ${
                      isFood ? "bg-[#4A2715]" : "bg-[#F2ECE4]"
                    }`}
                  />
                )}
                <span className="relative z-10">Semua Kategori</span>
              </button>

              {categoriesForDivision.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`relative shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? isFood
                          ? "text-[#F2ECE4]"
                          : "text-espresso"
                        : "opacity-70 hover:opacity-100"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={`cat-pill-${division}`}
                        transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                        className={`absolute inset-0 rounded-full ${
                          isFood ? "bg-[#4A2715]" : "bg-[#F2ECE4]"
                        }`}
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Menu Catalogue List */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${division}-${activeCategory}-${quickFilter}-${normalizedQuery}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            className="space-y-12 mt-4"
          >
            {groupedMenu.length === 0 ? (
              <div
                className={`rounded-3xl border p-12 text-center space-y-3 ${
                  isFood
                    ? "border-[#4A2715]/15 bg-white/50"
                    : "border-[#F2ECE4]/15 bg-[#160E0A]/30"
                }`}
              >
                <p className="font-display text-xl font-bold">
                  Menu yang dicari belum ketemu
                </p>
                <p className="text-sm opacity-75">
                  Coba kata kunci lain atau reset filter untuk melihat seluruh 81
                  pilihan minuman dan makanan Lunnar.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setQuickFilter("all");
                    setActiveCategory("all");
                  }}
                  className={`mt-2 px-5 py-2.5 rounded-full text-xs font-semibold cursor-pointer ${
                    isFood
                      ? "bg-[#4A2715] text-[#F2ECE4]"
                      : "bg-[#F2ECE4] text-espresso"
                  }`}
                >
                  Reset Filter
                </button>
              </div>
            ) : (
              groupedMenu.map(({ meta, subGroups }) => (
                <div key={meta.id} className="space-y-6">
                  {/* Category Header */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-current/20">
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em]">
                        {meta.label}
                      </h3>
                      <p className="text-xs sm:text-sm opacity-70 mt-1">
                        {meta.subtitle}
                      </p>
                    </div>
                    <span className="text-xs opacity-50 tabular-nums shrink-0">
                      Hal. {meta.pageCode}
                    </span>
                  </div>

                  {/* Subgroups */}
                  <div className="space-y-7">
                    {subGroups.map((sub) => (
                      <div key={sub.title ?? "default"} className="space-y-3">
                        {sub.title && (
                          <h4 className="text-sm font-bold tracking-wide opacity-80">
                            {sub.title}
                          </h4>
                        )}

                        <div className="grid md:grid-cols-2 gap-x-10 gap-y-2">
                          {sub.items.map((item) => (
                            <motion.button
                              key={item.id}
                              type="button"
                              onClick={() => setSelectedItem(item)}
                              whileHover={{ x: 4 }}
                              transition={{ type: "spring", stiffness: 420, damping: 28 }}
                              className={`group w-full text-left py-3.5 px-3 -mx-3 rounded-2xl transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel ${
                                isFood
                                  ? "hover:bg-[#4A2715]/[0.06]"
                                  : "hover:bg-[#F2ECE4]/[0.07]"
                              }`}
                            >
                              <div className="flex items-baseline gap-3">
                                <span className="font-medium text-base sm:text-[1.05rem] leading-snug">
                                  {item.name}
                                </span>

                                {item.signature && (
                                  <span
                                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${
                                      isFood
                                        ? "bg-[#4A2715] text-[#F2ECE4]"
                                        : "bg-[#C89362] text-[#110C09]"
                                    }`}
                                  >
                                    <Sparkles className="w-2.5 h-2.5" />
                                    Signature
                                  </span>
                                )}

                                {!item.signature && item.popular && (
                                  <span
                                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border shrink-0 ${
                                      isFood
                                        ? "border-[#4A2715]/25 text-[#4A2715]/80"
                                        : "border-[#F2ECE4]/25 text-[#F2ECE4]/85"
                                    }`}
                                  >
                                    <Star className="w-2.5 h-2.5" />
                                    Favorit
                                  </span>
                                )}

                                <span
                                  aria-hidden="true"
                                  className="flex-1 border-b border-dotted border-current/25 mx-1 translate-y-[-3px]"
                                />

                                <span className="font-display font-bold text-base sm:text-lg tabular-nums shrink-0">
                                  {formatMenuPrice(item.price)}
                                </span>
                              </div>

                              {item.note && (
                                <p className="text-xs opacity-65 mt-1 pr-12">
                                  {item.note}
                                </p>
                              )}
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Tax Note & Non-POS Guidance */}
        <div className="mt-14 pt-6 border-t border-current/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs opacity-70">
          <p>{BRAND.taxNote}</p>
          <p>Pemesanan dilakukan langsung di meja atau bar Lunnar Social Space.</p>
        </div>
      </div>

      {/* Read-Only Menu Item Info Modal (No Cart / No POS) */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="menu-item-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-[#1A120D] text-cream border border-cream/15 p-6 sm:p-7 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs text-caramel font-medium">
                    {selectedItem.category}
                    {selectedItem.subCategory ? ` · ${selectedItem.subCategory}` : ""}
                  </span>
                  <h3
                    id="menu-item-title"
                    className="font-display text-2xl font-bold text-cream"
                  >
                    {selectedItem.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Tutup detail menu"
                  className="p-2 rounded-full bg-cream/8 hover:bg-cream/15 text-cream cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-baseline justify-between py-4 border-y border-cream/10">
                <span className="text-xs text-cream/65">Harga Menu</span>
                <div className="text-right">
                  <span className="font-display text-3xl font-extrabold text-caramel tabular-nums">
                    {formatMenuPrice(selectedItem.price)}
                  </span>
                  <span className="block text-[11px] text-cream/55">
                    Belum termasuk pajak (TAX)
                  </span>
                </div>
              </div>

              <p className="text-sm text-cream/75 leading-relaxed">
                {selectedItem.note
                  ? `${selectedItem.note}. Tersedia setiap hari pukul 11.00 – 01.00 WIB di Lunnar Social Space Purwokerto.`
                  : `Tersedia setiap hari pukul 11.00 – 01.00 WIB di Lunnar Social Space Purwokerto. Tanyakan ketersediaan varian hangat/dingin atau level pedas kepada barista & crew kami.`}
              </p>

              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="px-5 py-2.5 rounded-full bg-cream text-espresso text-xs font-semibold hover:bg-caramel transition-colors cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
