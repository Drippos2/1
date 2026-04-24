import React from "react";
import { motion } from "framer-motion";
import { useLang } from "@/contexts/LangContext";

export default function CtaStrip({ onBookClick }) {
  const { tr } = useLang();
  return (
    <section className="relative section overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://static.prod-images.emergentagent.com/jobs/e43b77f6-51b2-49e2-9989-e4ce4fceb8db/images/70c8457f0e00c33e55375be19db01278e14a08b6d5fd08ac2904038a0dc5c8d3.png"
          alt=""
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#070a0d]/90 via-[#070a0d]/70 to-[#070a0d]/40" />
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="overline mb-6">{tr("cta.overline")}</div>
          <h2 className="font-display font-light text-4xl md:text-6xl lg:text-7xl leading-[1.02] tracking-tight whitespace-pre-line">
            {tr("cta.title")}
          </h2>
          <p className="mt-6 text-white/70 text-base md:text-lg max-w-xl">{tr("cta.body")}</p>
          <button
            data-testid="cta-book-btn"
            onClick={onBookClick}
            className="btn-primary mt-10 text-base"
          >
            {tr("cta.btn")} →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
