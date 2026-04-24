import React from "react";
import { motion } from "framer-motion";
import { Flame, Droplets, Waves, Sparkles } from "lucide-react";
import { useLang } from "@/contexts/LangContext";

const ICONS = [Flame, Droplets, Waves, Sparkles];

export default function Wellness({ onBookClick }) {
  const { tr } = useLang();
  const items = tr("wellness.items");
  return (
    <section id="wellness" className="section relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://static.prod-images.emergentagent.com/jobs/e43b77f6-51b2-49e2-9989-e4ce4fceb8db/images/07f00b7b4c15e4b94be7580fb48376e59442360ce13c71e8d57e81b6469c2fc9.png"
          alt=""
          className="w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070a0d] via-[#070a0d]/70 to-transparent" />
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10 grid lg:grid-cols-12 gap-10">
        <motion.div
          className="lg:col-span-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="overline mb-6">{tr("wellness.overline")}</div>
          <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
            {tr("wellness.title")}
          </h2>
          <p className="mt-6 text-white/70 text-base md:text-lg max-w-lg">
            {tr("wellness.subtitle")}
          </p>

          <div className="mt-10 flex items-baseline gap-4">
            <div className="font-display text-[color:var(--primary)] text-4xl md:text-5xl">
              {tr("wellness.price")}
            </div>
          </div>
          <div className="mt-2 text-white/50 text-sm">{tr("wellness.note")}</div>

          <button
            data-testid="wellness-book-btn"
            onClick={onBookClick}
            className="btn-primary mt-10"
          >
            {tr("nav.book")} →
          </button>
        </motion.div>

        <motion.div
          className="lg:col-span-6 grid grid-cols-2 gap-px bg-white/10 border border-white/10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          {(Array.isArray(items) ? items : []).map((it, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div
                key={i}
                data-testid={`wellness-item-${i}`}
                className="glass-dark p-6 md:p-8 min-h-[180px] flex flex-col justify-between group transition-colors hover:bg-white/[0.03]"
              >
                <Icon size={22} className="text-[color:var(--primary)]" />
                <div>
                  <div className="font-display text-xl md:text-2xl tracking-tight">{it.t}</div>
                  <div className="mt-2 text-white/60 text-sm">{it.d}</div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
