import React from "react";
import { motion } from "framer-motion";
import { useLang } from "@/contexts/LangContext";

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] } },
};

export default function About() {
  const { tr } = useLang();
  const stats = tr("about.stats");
  return (
    <section id="about" className="section relative bg-[var(--bg-dark)]">
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        <motion.div
          className="lg:col-span-5 lg:sticky lg:top-28"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={fade}
        >
          <div className="overline mb-6">{tr("about.overline")}</div>
          <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
            {tr("about.title")}
          </h2>
        </motion.div>

        <motion.div
          className="lg:col-span-7"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fade}
        >
          <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl">
            {tr("about.body")}
          </p>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 border border-white/10">
            {(Array.isArray(stats) ? stats : []).map((s, i) => (
              <div
                key={i}
                data-testid={`about-stat-${i}`}
                className="bg-[var(--bg-dark)] p-6 md:p-8"
              >
                <div className="font-display text-3xl md:text-4xl text-[color:var(--primary)] tracking-tight">
                  {s.value}
                </div>
                <div className="mt-2 text-xs tracking-[0.2em] uppercase text-white/50">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
