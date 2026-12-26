import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 950;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          setTimeout(onComplete, 260);
        }, 120);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  // SVG clip fill offset (from y=115 down to y=8)
  const fillY = 115 - (progress / 100) * 107;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F8F9FA] dark:bg-[#0B0D11]"
          aria-label="Loading BloodConnect Mysuru"
        >
          <div className="flex flex-col items-center gap-5">
            <div className="relative h-28 w-24">
              <svg viewBox="0 0 100 120" className="h-full w-full overflow-visible">
                <defs>
                  <clipPath id="drop-fill-clip">
                    <path d="M50 8 C50 8, 12 52, 12 78 C12 99, 29 114, 50 114 C71 114, 88 99, 88 78 C88 52, 50 8, 50 8 Z" />
                  </clipPath>
                  <linearGradient id="crimson-liquid" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f43f5e" />
                    <stop offset="55%" stopColor="#e11d48" />
                    <stop offset="100%" stopColor="#9f1239" />
                  </linearGradient>
                </defs>

                {/* Outer track outline */}
                <path
                  d="M50 8 C50 8, 12 52, 12 78 C12 99, 29 114, 50 114 C71 114, 88 99, 88 78 C88 52, 50 8, 50 8 Z"
                  className="fill-slate-200/70 stroke-slate-300 dark:fill-slate-800/70 dark:stroke-slate-700"
                  strokeWidth="2"
                />

                {/* Rising liquid */}
                <g clipPath="url(#drop-fill-clip)">
                  <rect
                    x="0"
                    y={fillY}
                    width="100"
                    height="120"
                    fill="url(#crimson-liquid)"
                  />
                  {/* Subtle liquid meniscus */}
                  <ellipse
                    cx="50"
                    cy={fillY}
                    rx="42"
                    ry="4"
                    fill="#fda4af"
                    fillOpacity="0.45"
                  />
                </g>

                {/* Specular highlight */}
                <path
                  d="M34 62 C30 72, 31 85, 39 94"
                  fill="none"
                  stroke="white"
                  strokeOpacity="0.45"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="text-center">
              <p className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
                BloodConnect
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Mysuru Voluntary Donor Network ·{' '}
                <span className="font-mono-num font-medium text-[#e11d48]">{progress}%</span>
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
