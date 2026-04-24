import React from "react";
import { useLang } from "@/contexts/LangContext";

export default function Footer() {
  const { tr } = useLang();
  return (
    <footer className="bg-[#06080a] border-t border-white/5 pt-20 pb-10 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-4 gap-10 pb-14">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm border border-[color:var(--primary)] flex items-center justify-center text-[color:var(--primary)] font-display text-sm">
                PŠ
              </div>
              <div>
                <div className="font-display text-lg">Penzión Štrba</div>
                <div className="text-[10px] tracking-[0.3em] text-white/50">★★★ • VYSOKÉ TATRY</div>
              </div>
            </div>
            <p className="mt-6 text-white/60 max-w-md leading-relaxed">
              {tr("footer.tagline")}
            </p>
          </div>
          <div>
            <div className="overline mb-5">{tr("nav.contact")}</div>
            <div className="space-y-2 text-white/70 text-sm">
              <div>+421 949 334 341</div>
              <div>info@penzion-strba.sk</div>
              <div>{tr("footer.address")}</div>
            </div>
          </div>
          <div>
            <div className="overline mb-5">Navigate</div>
            <div className="space-y-2 text-white/70 text-sm">
              <a href="#rooms" className="block hover:text-white">{tr("nav.rooms")}</a>
              <a href="#wellness" className="block hover:text-white">{tr("nav.wellness")}</a>
              <a href="#location" className="block hover:text-white">{tr("nav.location")}</a>
              <a href="#contact" className="block hover:text-white">{tr("nav.contact")}</a>
            </div>
          </div>
        </div>

        <div className="hairline" />
        <div className="pt-8 flex flex-wrap gap-4 justify-between items-center text-xs text-white/40">
          <div>© {new Date().getFullYear()} Penzión Štrba. {tr("footer.rights")}</div>
          <div className="tracking-[0.2em]">VYSOKÉ TATRY — SK</div>
        </div>
      </div>
    </footer>
  );
}
