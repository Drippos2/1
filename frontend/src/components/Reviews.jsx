import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { api } from "@/lib/api";
import { useLang } from "@/contexts/LangContext";

export default function Reviews() {
  const { lang, tr } = useLang();
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    api.get("/reviews").then((r) => setReviews(r.data)).catch(() => {});
  }, []);

  return (
    <section id="reviews" className="section bg-[#070a0d]">
      <div className="max-w-[1400px] mx-auto">
        <div className="max-w-3xl mb-16">
          <div className="overline mb-5">{tr("reviews.overline")}</div>
          <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
            {tr("reviews.title")}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((rev, i) => (
            <motion.div
              key={rev.id || i}
              data-testid={`review-${i}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="glass-dark p-8 md:p-10 flex flex-col gap-6 min-h-[320px]"
            >
              <Quote className="text-[color:var(--primary)]" size={28} />
              <p className="text-white/80 leading-relaxed text-base md:text-lg flex-1">
                {rev[`text_${lang}`] || rev.text_sk}
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-display text-lg">{rev.name}</div>
                  <div className="text-white/50 text-xs mt-1">{rev.country}</div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(rev.rating || 5)].map((_, s) => (
                    <Star key={s} size={14} className="fill-[color:var(--primary)] text-[color:var(--primary)]" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
