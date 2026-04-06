"use client";

import { useAppState } from "@/providers/app-state-provider";
import { getLocale, t } from "@/lib/i18n";

export function LanguageToggle() {
  const { state, updateProfile } = useAppState();
  const locale = getLocale(state.user.language);
  const copy = t(state.user.language);

  return (
    <div className="rounded-full border border-white/10 bg-slate-950/65 p-1 shadow-calm backdrop-blur">
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => updateProfile({ language: "Bahasa Indonesia" })}
          className={`rounded-full px-3 py-2 text-xs font-semibold transition ${
            locale === "id" ? "bg-tide text-slate-950" : "text-white/60 hover:text-white"
          }`}
          aria-pressed={locale === "id"}
        >
          {copy.languageId}
        </button>
        <button
          type="button"
          onClick={() => updateProfile({ language: "English" })}
          className={`rounded-full px-3 py-2 text-xs font-semibold transition ${
            locale === "en" ? "bg-tide text-slate-950" : "text-white/60 hover:text-white"
          }`}
          aria-pressed={locale === "en"}
        >
          {copy.languageEn}
        </button>
      </div>
    </div>
  );
}
