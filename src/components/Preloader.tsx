import { useEffect, useId, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const LUNNAR_CAT_PATH =
  "M149.524 57.8561C149.376 57.5669 148.94 57.6751 148.939 57.9998C148.939 59.0485 148.765 60.384 147.935 60.7829C146.505 61.4692 142.857 62.5932 141.77 62.7076C140.853 62.804 140.098 63.0437 139.007 61.2359C138.799 60.8929 138.276 61.0083 138.235 61.4069C138.008 63.6538 137.623 66.4056 136.467 68.3758C136.245 68.7536 135.672 68.4496 135.859 68.0536C136.487 66.7203 136.861 65.9347 136.801 65.149C136.771 64.763 136.423 64.5197 136.044 64.601C134.609 64.9096 131.708 64.8924 130.327 63.5645C128.346 61.6588 126.173 55.4462 123.716 53.2928C121.257 51.1388 122.59 48.3944 127.127 45.3074C131.662 42.2194 138.149 43.0111 139.294 43.2964C140.437 43.5821 141.237 43.2204 141.542 42.5341C141.542 42.5341 142.13 41.0001 140.051 40.456H140.049C138.677 40.1571 137.251 39.999 135.787 39.999C124.768 39.999 115.836 48.9328 115.836 59.9521C115.836 70.9714 124.768 79.9062 135.787 79.9062C138.898 79.9062 141.795 78.9858 141.795 78.9858C142.733 78.6636 147.059 77.0827 149.539 73.5556C152.432 69.4414 152.34 63.3516 149.525 57.855L149.524 57.8561ZM142.72 67.9522C141.779 68.0977 140.98 67.2981 141.125 66.3569C141.216 65.7677 141.688 65.2956 142.276 65.2042C143.217 65.0584 144.019 65.8594 143.873 66.8006C143.781 67.3898 143.309 67.8608 142.72 67.9518V67.9522ZM148.407 66.2712C147.835 66.1723 147.379 65.7132 147.284 65.1412C147.139 64.2663 147.808 63.5104 148.654 63.5104C149.422 63.5104 150.046 64.1329 150.046 64.9021C150.046 65.7515 149.283 66.4228 148.406 66.2712H148.407Z";

const WORDMARK_LETTERS = ["L", "U", "N", "N", "A", "R"];
const AWWWARDS_EASE = [0.76, 0, 0.24, 1] as const;

interface PreloaderProps {
  onComplete?: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const clipId = useId();
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "locked" | "done">("loading");

  useEffect(() => {
    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    if (prefersReduced) {
      setProgress(100);
      setPhase("done");
      onComplete?.();
      return undefined;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const durationMs = 2050;
    const start = performance.now();
    let rafId = 0;
    let lockTimer = 0;
    let doneTimer = 0;

    // Ease-in-out cubic curve so the counter accelerates smoothly then settles into 100
    const easeProgress = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      const next = Math.round(easeProgress(t) * 100);
      setProgress(next);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPhase("locked");
        lockTimer = window.setTimeout(() => {
          setPhase("done");
          doneTimer = window.setTimeout(() => {
            document.body.style.overflow = prevOverflow;
            onComplete?.();
          }, 820);
        }, 280);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(lockTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  // SVG viewBox is y: 39..81 (height 42). Map progress 0..100 to clip rect rising from 81 -> 39
  const fillHeight = (progress / 100) * 44;
  const fillY = 82 - fillHeight;
  const isVisible = phase !== "done";

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="lunnar-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 0.9 } }}
          className="fixed inset-0 z-[100] pointer-events-auto select-none"
          role="status"
          aria-live="polite"
          aria-label={`Memuat Lunnar Social Space ${progress}%`}
        >
          {/* Secondary trailing warm-roast curtain for Awwwards layered wipe depth */}
          <motion.div
            aria-hidden="true"
            initial={{ y: "0%" }}
            exit={{
              y: "-100%",
              transition: { duration: 0.78, delay: 0.1, ease: AWWWARDS_EASE },
            }}
            className="absolute inset-0 bg-[#4F2E1E]"
          />

          {/* Primary Espresso Noir Curtain */}
          <motion.div
            initial={{ y: "0%" }}
            exit={{
              y: "-100%",
              transition: { duration: 0.76, ease: AWWWARDS_EASE },
            }}
            className="absolute inset-0 bg-[#110C09] flex flex-col justify-between overflow-hidden"
          >
            {/* Ambient radial roast glow pulsing subtly behind logo */}
            <motion.div
              aria-hidden="true"
              animate={{
                opacity: phase === "locked" ? 0.65 : 0.35,
                scale: phase === "locked" ? 1.15 : 1,
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(200,147,98,0.22)_0%,rgba(79,46,30,0.16)_40%,rgba(17,12,9,0)_72%)] blur-2xl"
            />

            {/* Top minimal editorial bar */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16, transition: { duration: 0.25 } }}
              transition={{ duration: 0.5 }}
              className="relative z-10 flex items-center justify-between px-6 sm:px-10 pt-7 text-[11px] tracking-[0.22em] uppercase text-[#F2ECE4]/50"
            >
              <span>Lunnar Social Space</span>
              <span className="hidden sm:inline">Purwokerto · 11.00 – 01.00</span>
            </motion.div>

            {/* Centerpiece Animated Logo Assembly */}
            <motion.div
              exit={{
                opacity: 0,
                y: -36,
                scale: 0.96,
                transition: { duration: 0.38, ease: [0.4, 0, 0.2, 1] },
              }}
              className="relative z-10 flex flex-col items-center justify-center px-6"
            >
              {/* Crescent Cat SVG with Orbital Ring + Stroke Trace + Rising Fill */}
              <motion.div
                animate={{
                  scale: phase === "locked" ? 1.06 : 1,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="relative w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center"
              >
                {/* Delicate orbital caramel ring */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 160 160"
                  className="absolute inset-0 w-full h-full -rotate-90"
                >
                  <circle
                    cx="80"
                    cy="80"
                    r="74"
                    fill="none"
                    stroke="rgba(242,236,228,0.08)"
                    strokeWidth="1"
                  />
                  <motion.circle
                    cx="80"
                    cy="80"
                    r="74"
                    fill="none"
                    stroke="#C89362"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0.3 }}
                    animate={{
                      pathLength: progress / 100,
                      opacity: phase === "locked" ? 1 : 0.75,
                    }}
                    transition={{ duration: 0.12, ease: "linear" }}
                  />
                </svg>

                {/* Authentic Lunnar Crescent Cat Logo Mark */}
                <svg
                  viewBox="114 38 40 44"
                  className="w-20 h-20 sm:w-24 sm:h-24 overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <clipPath id={clipId}>
                      <rect x="112" y={fillY} width="46" height={fillHeight + 2} />
                    </clipPath>
                    <linearGradient
                      id={`${clipId}-grad`}
                      x1="0%"
                      y1="100%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#C89362" />
                      <stop offset="45%" stopColor="#F2ECE4" />
                      <stop offset="100%" stopColor="#FFFFFF" />
                    </linearGradient>
                  </defs>

                  {/* 1. Ghost silhouette guide */}
                  <path
                    d={LUNNAR_CAT_PATH}
                    fill="rgba(242, 236, 228, 0.08)"
                  />

                  {/* 2. Liquid rising fill clipped to progress */}
                  <path
                    d={LUNNAR_CAT_PATH}
                    fill={`url(#${clipId}-grad)`}
                    clipPath={`url(#${clipId})`}
                  />

                  {/* 3. Precision caramel contour trace */}
                  <motion.path
                    d={LUNNAR_CAT_PATH}
                    fill="none"
                    stroke="#C89362"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0.9 }}
                    animate={{
                      pathLength: 1,
                      opacity: phase === "locked" ? 0 : 0.95,
                    }}
                    transition={{
                      pathLength: { duration: 1.45, ease: [0.65, 0, 0.35, 1] },
                      opacity: { duration: 0.3 },
                    }}
                  />
                </svg>
              </motion.div>

              {/* Masked Staggered Wordmark */}
              <div className="mt-7 flex flex-col items-center gap-2">
                <div className="overflow-hidden flex items-center gap-1.5 sm:gap-2.5">
                  {WORDMARK_LETTERS.map((letter, idx) => (
                    <motion.span
                      key={`${letter}-${idx}`}
                      initial={{ y: "115%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.25 + idx * 0.06,
                        ease: AWWWARDS_EASE,
                      }}
                      className="font-display text-2xl sm:text-3xl font-extrabold tracking-[0.26em] text-[#F2ECE4]"
                    >
                      {letter}
                    </motion.span>
                  ))}
                </div>

                <div className="overflow-hidden">
                  <motion.p
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 0.72 }}
                    transition={{ duration: 0.6, delay: 0.7, ease: AWWWARDS_EASE }}
                    className="font-serif italic text-base sm:text-lg text-[#C89362]"
                  >
                    Coffee, Billiard &amp; Late-Night Corner
                  </motion.p>
                </div>
              </div>
            </motion.div>

            {/* Bottom Progress Bar & Large Editorial Counter */}
            <motion.div
              exit={{ opacity: 0, y: 16, transition: { duration: 0.25 } }}
              className="relative z-10 px-6 sm:px-10 pb-8 space-y-4"
            >
              <div className="flex items-end justify-between gap-4">
                <p className="text-xs text-[#F2ECE4]/50 tracking-wide">
                  {phase === "locked"
                    ? "Welcome to Lunnar."
                    : "Menyiapkan ruang singgahmu..."}
                </p>

                <div className="font-display text-4xl sm:text-5xl font-bold tabular-nums leading-none text-[#F2ECE4]">
                  {String(progress).padStart(2, "0")}
                  <span className="text-base sm:text-lg font-medium text-[#C89362] ml-1">
                    %
                  </span>
                </div>
              </div>

              {/* Hairline progress rail */}
              <div className="h-[2px] w-full bg-[#F2ECE4]/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#4F2E1E] via-[#C89362] to-[#F2ECE4] origin-left"
                  style={{ scaleX: progress / 100 }}
                />
              </div>
            </motion.div>

            {/* Bottom accent hairline edge that flashes as curtain lifts */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#C89362]/60 to-transparent"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
