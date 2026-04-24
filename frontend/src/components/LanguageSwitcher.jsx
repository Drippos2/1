import React from "react";
import { useLang } from "@/contexts/LangContext";
import { SUPPORTED_LANGS } from "@/lib/i18n";

const FLAGS = { sk: "SK", en: "EN", de: "DE" };

export default function LanguageSwitcher({ variant = "dark" }) {
  const { lang, setLang } = useLang();
  const color = variant === "dark" ? "text-white/70" : "text-black/70";
  return (
    <div data-testid="language-switcher" className="flex items-center gap-1 text-xs tracking-[0.2em]">
      {SUPPORTED_LANGS.map((code, i) => (
        <React.Fragment key={code}>
          {i > 0 && <span className={`${color} opacity-40`}>/</span>}
          <button
            data-testid={`lang-${code}`}
            onClick={() => setLang(code)}
            className={`px-1.5 py-1 transition-colors ${
              lang === code
                ? "text-[color:var(--primary)]"
                : `${color} hover:text-white`
            }`}
            aria-label={`Switch to ${code.toUpperCase()}`}
          >
            {FLAGS[code]}
          </button>
        </React.Fragment>
      ))}
    </div>
  );
}
