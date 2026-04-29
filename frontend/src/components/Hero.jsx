import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";
import { useLang } from "@/contexts/LangContext";

const HERO_IMAGES = [
  "https://customer-assets.emergentagent.com/job_mountain-escape-23/artifacts/wnn6gm19_IMG_6789.jpg",
  "https://customer-assets.emergentagent.com/job_mountain-escape-23/artifacts/vd8gtsuh_1.jpg",
  "https://customer-assets.emergentagent.com/job_mountain-escape-23/artifacts/8964vn4n_2.jpg",
  "https://customer-assets.emergentagent.com/job_mountain-escape-23/artifacts/2qjpdhxy_3.jpg",
];

const SLIDE_MS = 3500;

export default function Hero({ onBookClick }) {
  const { tr } = useLang();
  const [idx, setIdx] = useState(0);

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
    <section
      id="top"
      className="relative min-h-screen flex items-end overflow-hidden bg-white"
    >
      {/* Image stack */}
      <div className="absolute inset-0">
        <AnimatePresence>
          <motion.img
            key={idx}
            src={HERO_IMAGES[idx]}
            alt=""
            className="absolute inset-0 w-full h-full object-cover hero-photo"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
            data-testid={`hero-slide-${idx}`}
          />
        </AnimatePresence>
        {/* Soft white wash on the left for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-white/10" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto w-full px-6 md:px-10 pb-20 md:pb-32 pt-36">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-2 mb-6" data-testid="hero-overline">
            <MapPin size={14} className="text-[color:var(--accent)]" />
            <span className="overline">{tr("hero.overline")}</span>
          </div>
          <h1
            className="font-display font-semibold text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] leading-[0.98] tracking-tight text-slate-900"
            data-testid="hero-title"
          >
            <span className="block">{tr("hero.title1")}</span>
            <span className="block text-[color:var(--accent)]">{tr("hero.title2")}</span>
          </h1>
          <p className="mt-7 max-w-xl text-slate-600 text-base md:text-lg leading-relaxed">
            {tr("hero.subtitle")}
          </p>

          <div className="mt-9 flex flex-wrap gap-3 items-center">
            <button data-testid="hero-cta-btn" onClick={onBookClick} className="btn-primary">
              {tr("hero.cta")}
            </button>
            <a href="#about" className="btn-outline" data-testid="hero-secondary-btn">
              {tr("hero.ctaSecondary")}
            </a>
          </div>

          {/* Trust strip */}
          <div className="mt-12 flex flex-wrap items-center gap-8 text-sm text-slate-500">
            <div>
              <div className="font-display text-slate-900 text-xl font-semibold">★★★</div>
              <div className="text-xs tracking-wider mt-1">VYSOKÉ TATRY</div>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div>
              <div className="font-display text-slate-900 text-xl font-semibold">8 km</div>
              <div className="text-xs tracking-wider mt-1">ŠTRBSKÉ PLESO</div>
            </div>
            <div className="h-8 w-px bg-slate-200 hidden sm:block" />
            <div className="hidden sm:block">
              <div className="font-display text-slate-900 text-xl font-semibold">365</div>
              <div className="text-xs tracking-wider mt-1">DAYS / ROK</div>
            </div>
          </div>
        </motion.div>

        {/* Slide dots */}
        <div className="absolute right-6 md:right-10 bottom-10 flex gap-2">
          {HERO_IMAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              data-testid={`hero-dot-${i}`}
              className={`h-1.5 rounded-full transition-all ${
                i === idx ? "w-8 bg-[color:var(--accent)]" : "w-3 bg-slate-300"
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        <a
          href="#about"
          className="absolute left-6 md:left-10 bottom-10 flex items-center gap-3 text-xs tracking-[0.25em] text-slate-500 hover:text-slate-900 transition-colors"
        >
          <span>SCROLL</span>
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            <ArrowDown size={14} />
          </motion.span>
        </a>
      </div>
    </section>
  );
}
