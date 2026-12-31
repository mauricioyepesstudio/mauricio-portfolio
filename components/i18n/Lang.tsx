"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { EN, ES } from "@/lib/i18n-dict";

export type Lang = "es" | "en";

/** Rutas con texto completo en los dos idiomas. */
const BILINGUAL = ["/", "/contact", "/real-group-entertainment", "/crear", "/kits"];
const KEY = "rge_lang";

const Ctx = createContext<{ lang: Lang; bilingual: boolean; choose: (l: Lang) => void }>({
  lang: "es",
  bilingual: false,
  choose: () => {},
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const bilingual = BILINGUAL.includes(pathname);
  const [chosen, setChosen] = useState<Lang | null>(null);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {}
    setChosen(saved === "es" || saved === "en" ? saved : navigator.language.toLowerCase().startsWith("es") ? "es" : "en");
  }, []);

  // El HTML del servidor conserva el idioma original de cada página (SEO).
  const original: Lang = pathname === "/" || pathname === "/kits" ? "es" : "en";
  const lang: Lang = bilingual ? chosen ?? original : "en";

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const choose = useCallback((l: Lang) => {
    setChosen(l);
    try {
      localStorage.setItem(KEY, l);
    } catch {}
  }, []);

  return <Ctx.Provider value={{ lang, bilingual, choose }}>{children}</Ctx.Provider>;
}

export function useTr() {
  const { lang } = useContext(Ctx);
  return useCallback((text: string) => (lang === "es" ? ES[text] : EN[text]) ?? text, [lang]);
}

/** Texto traducible dentro de componentes de servidor. */
export function T({ k }: { k: string }) {
  return <>{useTr()(k)}</>;
}

export function LanguageSwitch({ className = "" }: { className?: string }) {
  const { lang, bilingual, choose } = useContext(Ctx);
  if (!bilingual) return null;
  return (
    <div role="group" aria-label="Language / Idioma" className={`flex items-center gap-1 ${className}`}>
      {(["es", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => choose(code)}
          aria-pressed={lang === code}
          className={`min-h-9 min-w-9 rounded-full text-xs font-bold uppercase ${lang === code ? "bg-gold text-black" : "text-bone hover:text-paper"}`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
