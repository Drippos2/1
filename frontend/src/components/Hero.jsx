import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useLang } from "@/contexts/LangContext";

const HERO_IMAGES = [
  "https://customer-assets.emergentagent.com/job_mountain-escape-23/artifacts/vd8gtsuh_1.jpg",
  "https://customer-assets.emergentagent.com/job_mountain-escape-23/artifacts/8964vn4n_2.jpg",
  "https://customer-assets.emergentagent.com/job_mountain-escape-23/artifacts/2qjpdhxy_3.jpg",
];

const SLIDE_MS = 3500; // 3.5s — pohodlné na pozeranie, no nie nudné

export default function Hero({ onBookClick }) {
  const { tr } = useLang();
  const [idx, setIdx] = useState(0);

  // Preload all images so the loop is smooth from the first cycle
  useEffect(() => {
    HERO_IMAGES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % HERO_IMAGES.length);
    }, SLIDE_MS);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="relative min-h-screen grain flex items-end overflow-hidden bg-[#070a0d]">
      {/* Rotating photo stack */}
      <div className="absolute inset-0">
        <AnimatePresence>
          <motion.img
            key={idx}
            src={HERO_IMAGES[idx]}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
            data-testid={`hero-slide-${idx}`}
          />
        </AnimatePresence>
        {/* Dark readability overlays */}
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-[#070a0d]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070a0d]/70 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto w-full px-6 md:px-10 pb-24 md:pb-36 pt-36">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="overline mb-6" data-testid="hero-overline">{tr("hero.overline")}</div>
          <h1 className="font-display font-light text-5xl sm:text-6xl lg:text-8xl leading-[0.95] tracking-tight max-w-5xl">
            <span className="block text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.8)]">{tr("hero.title1")}</span>
            <span className="block shimmer italic" data-testid="hero-title">
              {tr("hero.title2")}
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-white/80 text-base md:text-lg leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
            {tr("hero.subtitle")}
          </p>

          <div className="mt-10 flex flex-wrap gap-4 items-center">
            <button
              data-testid="hero-cta-btn"
              onClick={onBookClick}
              className="btn-primary"
            >
              {tr("hero.cta")}
            </button>
            <a href="#about" className="btn-outline" data-testid="hero-secondary-btn">
              {tr("hero.ctaSecondary")}
            </a>
          </div>
        </motion.div>

        <motion.a
          href="#about"
          className="absolute left-6 md:left-10 bottom-8 flex items-center gap-3 text-xs tracking-[0.25em] text-white/70 hover:text-white transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span>SCROLL</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown size={14} />
          </motion.span>
        </motion.a>

        <div className="absolute right-6 md:right-10 bottom-8 hidden md:flex flex-col items-end gap-1 text-xs tracking-[0.2em] text-white/60">
          <div>49.0680°N / 20.0500°E</div>
          <div>1355 M.A.S.L</div>
        </div>
      </div>
    </section>
  );
}
