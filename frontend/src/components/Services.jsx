import React from "react";
import { motion } from "framer-motion";
import {
  UtensilsCrossed,
  Coffee,
  ParkingCircle,
  Snowflake,
  Mountain,
  ChefHat,
  GraduationCap,
  Baby,
} from "lucide-react";
import { useLang } from "@/contexts/LangContext";

const ICONS = [UtensilsCrossed, Coffee, ParkingCircle, Snowflake, Mountain, ChefHat, GraduationCap, Baby];

export default function Services() {
  const { tr } = useLang();
  const items = tr("services.items");
  return (
    <section id="services" className="section bg-[var(--bg-dark)]">
      <div className="max-w-[1400px] mx-auto">
        <div className="max-w-3xl mb-16">
          <div className="overline mb-5">{tr("services.overline")}</div>
          <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
            {tr("services.title")}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {(Array.isArray(items) ? items : []).map((it, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <motion.div
                key={i}
                data-testid={`service-item-${i}`}
                className="bg-[var(--bg-dark)] p-8 min-h-[200px] flex flex-col justify-between transition-colors hover:bg-white/[0.02]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              >
                <Icon size={22} className="text-[color:var(--primary)]" strokeWidth={1.5} />
                <div>
                  <div className="font-display text-xl tracking-tight">{it.t}</div>
                  <div className="mt-1.5 text-white/55 text-sm">{it.d}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
