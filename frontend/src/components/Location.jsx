import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Snowflake, Sparkles, MapPin, ExternalLink } from "lucide-react";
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
    <section id="location" className="section bg-white">
      <div className="max-w-[1400px] mx-auto">
        <div className="max-w-3xl mb-12">
          <div className="overline mb-5">{tr("location.overline")}</div>
          <h2 className="font-display font-semibold text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
            {tr("location.title")}
          </h2>
          <p className="mt-5 text-slate-600 text-base md:text-lg">{tr("location.subtitle")}</p>
        </div>

        <div className="flex flex-wrap gap-3 mb-8">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                data-testid={`location-tab-${t.id}`}
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all border ${
                  active
                    ? "bg-[color:var(--accent)] text-white border-[color:var(--accent)] shadow-md shadow-sky-200"
                    : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                }`}
              >
                <Icon size={15} />
                {tr(t.labelKey)}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {(Array.isArray(active?.items) ? active.items : []).map((item, i) => (
              <div
                key={item}
                data-testid={`location-item-${tab}-${i}`}
                className="surface-card p-6 min-h-[140px] flex flex-col justify-between"
              >
                <div className="overline">0{i + 1}</div>
                <div className="font-display text-lg md:text-xl font-semibold tracking-tight text-slate-900">{item}</div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 surface-card p-6 md:p-8 flex flex-wrap gap-6 items-center justify-between">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[color:var(--accent-soft)] flex items-center justify-center text-[color:var(--accent)] shrink-0">
              <MapPin size={20} />
            </div>
            <div>
              <div className="overline mb-1">Adresa</div>
              <div className="font-display text-xl font-semibold text-slate-900">Horská 1130/31</div>
              <div className="text-slate-500 text-sm">059 41 Tatranská Štrba, Slovensko</div>
            </div>
          </div>
          <a
            data-testid="location-map-link"
            href="https://maps.google.com/?q=Horská+1130/31,+Tatranská+Štrba"
            target="_blank"
            rel="noreferrer"
            className="btn-outline text-sm"
          >
            Google Maps <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
