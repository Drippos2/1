import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, Bed } from "lucide-react";
import { api } from "@/lib/api";
import { useLang } from "@/contexts/LangContext";

export default function Rooms({ onBookRoom }) {
  const { lang, tr } = useLang();
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    api.get("/rooms").then((r) => setRooms(r.data)).catch(() => {});
  }, []);

  return (
    <section id="rooms" className="section relative bg-[#070a0d]">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="overline mb-5">{tr("rooms.overline")}</div>
            <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
              {tr("rooms.title")}
            </h2>
            <p className="mt-5 text-white/65 text-base md:text-lg max-w-xl">
              {tr("rooms.subtitle")}
            </p>
          </div>
          <div className="font-display text-white/30 text-6xl md:text-7xl hidden md:block">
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
                className="room-card group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <div className="aspect-[4/5] overflow-hidden relative">
                  <img
                    src={room.image}
                    alt={name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute top-5 left-5 overline">0{i + 1}</div>
                  <div className="absolute top-5 right-5 font-display text-white/90 text-sm">
                    {tr("rooms.from")}{" "}
                    <span className="text-[color:var(--primary)] text-base">
                      €{room.price_per_night}
                    </span>
                    <span className="text-white/60 text-xs ml-1">{tr("rooms.night")}</span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-display text-2xl md:text-3xl tracking-tight leading-tight">
                      {name}
                    </h3>
                    <p className="mt-2 text-white/70 text-sm leading-relaxed line-clamp-2">
                      {desc}
                    </p>
                    <div className="mt-4 flex items-center gap-5 text-xs text-white/60">
                      <span className="flex items-center gap-1.5">
                        <Users size={14} /> {room.capacity}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Bed size={14} /> {room.total_units}
                      </span>
                    </div>
                    <button
                      data-testid={`room-book-${room.id}`}
                      onClick={() => onBookRoom?.(room.id)}
                      className="mt-5 w-full text-sm tracking-[0.12em] py-3 border border-white/25 hover:border-[color:var(--primary)] hover:text-[color:var(--primary)] transition-colors"
                    >
                      {tr("rooms.book")} →
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
