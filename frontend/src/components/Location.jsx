import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Snowflake, Sparkles } from "lucide-react";
import { useLang } from "@/contexts/LangContext";

export default function Location() {
  const { tr } = useLang();
  const [tab, setTab] = useState("summer");

  const tabs = [
    { id: "summer", icon: Sun, labelKey: "location.summer", items: tr("location.summerItems") },
    { id: "winter", icon: Snowflake, labelKey: "location.winter", items: tr("location.winterItems") },
    { id: "relax", icon: Sparkles, labelKey: "location.relax", items: tr("location.relaxItems") },
  ];
  const active = tabs.find((t) => t.id === tab);

  return (
    <section id="location" className="section relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/32275767/pexels-photo-32275767.jpeg"
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070a0d] via-[#070a0d]/70 to-[#070a0d]" />
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="max-w-3xl mb-16">
          <div className="overline mb-5">{tr("location.overline")}</div>
          <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
            {tr("location.title")}
          </h2>
          <p className="mt-5 text-white/70 text-base md:text-lg">{tr("location.subtitle")}</p>
        </div>

        <div className="flex flex-wrap gap-3 mb-10">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                data-testid={`location-tab-${t.id}`}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 px-5 py-3 text-sm tracking-wide border transition-all ${
                  tab === t.id
                    ? "bg-[color:var(--primary)] text-black border-[color:var(--primary)]"
                    : "border-white/15 text-white/70 hover:border-white/40 hover:text-white"
                }`}
              >
                <Icon size={16} />
                {tr(t.labelKey)}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10"
          >
            {(Array.isArray(active?.items) ? active.items : []).map((item, i) => (
              <div
                key={item}
                data-testid={`location-item-${tab}-${i}`}
                className="glass-dark p-6 md:p-8 min-h-[150px] flex flex-col justify-between"
              >
                <div className="overline">0{i + 1}</div>
                <div className="font-display text-lg md:text-xl tracking-tight">{item}</div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-16 glass-dark p-6 md:p-8 flex flex-wrap gap-8 items-center justify-between">
          <div>
            <div className="overline mb-2">{tr("footer.address").split(",")[0]}</div>
            <div className="font-display text-xl md:text-2xl">Horská 1130/31</div>
            <div className="text-white/60 text-sm">059 41 Tatranská Štrba, Slovensko</div>
          </div>
          <a
            data-testid="location-map-link"
            href="https://maps.google.com/?q=Horská+1130/31,+Tatranská+Štrba"
            target="_blank"
            rel="noreferrer"
            className="btn-outline text-sm"
          >
            Google Maps →
          </a>
        </div>
      </div>
    </section>
  );
}
