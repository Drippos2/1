import React from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useLang } from "@/contexts/LangContext";

export default function Hero({ onBookClick }) {
  const { tr } = useLang();
  return (
    <section id="top" className="relative min-h-screen hero-bg grain flex items-end">
      {/* Layered mountain silhouettes */}
      <svg
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        className="peaks"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="p1" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#1a2029" />
            <stop offset="100%" stopColor="#0a0d10" />
          </linearGradient>
          <linearGradient id="p2" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#242c37" />
            <stop offset="100%" stopColor="#12171d" />
          </linearGradient>
        </defs>
        <path
          d="M0 420 L 160 260 L 260 340 L 420 180 L 560 320 L 700 240 L 840 360 L 1000 220 L 1160 340 L 1280 260 L 1440 380 L 1440 600 L 0 600 Z"
          fill="url(#p2)"
        />
        <path
          d="M0 500 L 180 380 L 340 460 L 520 360 L 700 450 L 880 380 L 1060 470 L 1240 400 L 1440 480 L 1440 600 L 0 600 Z"
          fill="url(#p1)"
        />
        <path
          d="M0 540 L 220 480 L 460 520 L 700 470 L 940 520 L 1180 475 L 1440 540 L 1440 600 L 0 600 Z"
          fill="#0a0d10"
        />
      </svg>

      {/* Star speckle */}
      <div className="absolute inset-0 pointer-events-none opacity-70">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute w-[2px] h-[2px] rounded-full bg-white"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 60}%`,
              opacity: 0.2 + ((i * 13) % 80) / 200,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto w-full px-6 md:px-10 pb-24 md:pb-36 pt-36">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="overline mb-6" data-testid="hero-overline">{tr("hero.overline")}</div>
          <h1 className="font-display font-light text-5xl sm:text-6xl lg:text-8xl leading-[0.95] tracking-tight max-w-5xl">
            <span className="block text-white">{tr("hero.title1")}</span>
            <span className="block shimmer italic" data-testid="hero-title">
              {tr("hero.title2")}
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-white/70 text-base md:text-lg leading-relaxed">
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
          className="absolute left-6 md:left-10 bottom-8 flex items-center gap-3 text-xs tracking-[0.25em] text-white/50 hover:text-white transition-colors"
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

        <div className="absolute right-6 md:right-10 bottom-8 hidden md:flex flex-col items-end gap-1 text-xs tracking-[0.2em] text-white/40">
          <div>49.0680°N / 20.0500°E</div>
          <div>1355 M.A.S.L</div>
        </div>
      </div>
    </section>
  );
}
