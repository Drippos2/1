import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, Bed, ArrowRight } from "lucide-react";
import { api } from "@/lib/api";
import { useLang } from "@/contexts/LangContext";

export default function Rooms({ onBookRoom }) {
  const { lang, tr } = useLang();
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    api.get("/rooms").then((r) => setRooms(r.data)).catch(() => {});
  }, []);

  return (
    <section id="rooms" className="section bg-[color:var(--bg-soft)]">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="overline mb-5">{tr("rooms.overline")}</div>
            <h2 className="font-display font-semibold text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
              {tr("rooms.title")}
            </h2>
            <p className="mt-5 text-slate-600 text-base md:text-lg max-w-xl">
              {tr("rooms.subtitle")}
            </p>
          </div>
          <div className="font-display text-slate-200 text-6xl md:text-7xl hidden md:block font-semibold">
            / 03
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room, i) => {
            const name = room[`name_${lang}`] || room.name_sk;
            const desc = room[`description_${lang}`] || room.description_sk;
            return (
              <motion.div
                key={room.id}
                data-testid={`room-card-${room.id}`}
                className="room-card group flex flex-col"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img src={room.image} alt={name} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full text-xs tracking-wider font-semibold text-slate-700">
                    0{i + 1}
                  </div>
                  <div className="absolute top-4 right-4 bg-[color:var(--accent)] text-white px-3 py-1.5 rounded-full text-sm font-semibold">
                    {tr("rooms.from")} €{room.price_per_night}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight text-slate-900">
                    {name}
                  </h3>
                  <p className="mt-2 text-slate-600 text-sm leading-relaxed line-clamp-2">{desc}</p>
                  <div className="mt-4 flex items-center gap-5 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Users size={14} className="text-[color:var(--accent)]" /> {room.capacity}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Bed size={14} className="text-[color:var(--accent)]" /> {room.total_units}
                    </span>
                    <span className="text-slate-400">{tr("rooms.night")}</span>
                  </div>
                  <button
                    data-testid={`room-book-${room.id}`}
                    onClick={() => onBookRoom?.(room.id)}
                    className="mt-5 w-full inline-flex items-center justify-between gap-2 px-4 py-3 rounded-xl border border-slate-200 text-slate-700 hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] transition-colors text-sm font-medium"
                  >
                    {tr("rooms.book")} <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
