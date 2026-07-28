"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  hasCookieConsent,
  readCookieConsent,
  saveCookieConsent,
} from "@/lib/cookie-consent";
import { cn } from "@/lib/utils";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    if (!hasCookieConsent()) {
      setVisible(true);
      return;
    }
    setAnalytics(readCookieConsent()?.analytics ?? false);
  }, []);

  const accept = (allowAnalytics: boolean) => {
    saveCookieConsent(allowAnalytics);
    setAnalytics(allowAnalytics);
    setVisible(false);
    setShowSettings(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[100] p-4 sm:p-6"
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-desc"
    >
      <div className="cookie-consent-panel mx-auto max-w-3xl">
        <p id="cookie-consent-title" className="text-gold-label">
          Kolačići i privatnost
        </p>
        <p
          id="cookie-consent-desc"
          className="mt-3 text-sm leading-7 text-[#F8F5EF]/70"
        >
          Koristimo neophodne kolačiće i lokalno skladištenje (korpa) da sajt
          radi ispravno. Analitičke kolačiće koristimo samo uz vašu saglasnost.
          Više informacija u{" "}
          <Link
            href="/politika-privatnosti"
            className="text-[#F3DFA2] underline underline-offset-2 hover:text-[#D6B25E]"
          >
            Politici privatnosti
          </Link>
          .
        </p>

        {showSettings ? (
          <div className="mt-5 space-y-3 border-t border-[#F8F5EF]/10 pt-5">
            <div className="flex items-start justify-between gap-4 rounded border border-[#F8F5EF]/10 bg-[#080808]/40 p-4">
              <div>
                <p className="text-sm font-semibold text-[#F8F5EF]">
                  Neophodni
                </p>
                <p className="mt-1 text-xs leading-6 text-[#F8F5EF]/50">
                  Omogućavaju osnovno funkcionisanje sajta (korpa, zapamćen
                  izbor kolačića). Uvek aktivni.
                </p>
              </div>
              <span className="text-[10px] font-semibold tracking-[0.14em] text-[#D6B25E] uppercase">
                Uvek uklj.
              </span>
            </div>
            <label className="flex cursor-pointer items-start justify-between gap-4 rounded border border-[#F8F5EF]/10 bg-[#080808]/40 p-4">
              <div>
                <p className="text-sm font-semibold text-[#F8F5EF]">
                  Analitički
                </p>
                <p className="mt-1 text-xs leading-6 text-[#F8F5EF]/50">
                  Pomažu nam da razumemo korišćenje sajta. Trenutno nisu
                  aktivni dok ne date saglasnost.
                </p>
              </div>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="mt-1 size-4 accent-[#D6B25E]"
              />
            </label>
            <button
              type="button"
              onClick={() => accept(analytics)}
              className="btn-gold-primary w-full justify-center sm:w-auto"
            >
              Sačuvaj izbor
            </button>
          </div>
        ) : (
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={() => accept(true)}
              className="btn-gold-primary justify-center"
            >
              Prihvati sve
            </button>
            <button
              type="button"
              onClick={() => accept(false)}
              className="btn-gold-dark justify-center"
            >
              Samo neophodne
            </button>
            <button
              type="button"
              onClick={() => setShowSettings(true)}
              className={cn(
                "justify-center px-4 py-3 text-[10px] font-semibold tracking-[0.14em] text-[#F8F5EF]/60 uppercase transition hover:text-[#F3DFA2]",
              )}
            >
              Podešavanja
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
