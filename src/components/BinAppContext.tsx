"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { DICTIONARIES, getLocaleMeta, type Dictionary, type Locale } from "@/lib/i18n";

export type BinTheme = "cinema" | "sepia" | "contrast";

export interface DiaryLog {
  filmId: string;
  rating: number;
  rewatch: boolean;
  spoiler: boolean;
  note: string;
  loggedAt: string;
}

interface BinContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  dict: Dictionary;
  dir: "ltr" | "rtl";
  theme: BinTheme;
  setTheme: (t: BinTheme) => void;
  userCountry: string;
  setUserCountry: (c: string) => void;
  radarFilms: string[];
  toggleRadar: (filmId: string) => void;
  diaryLogs: Record<string, DiaryLog>;
  saveDiaryLog: (log: DiaryLog) => void;
  logModalFilmId: string | null;
  openLogModal: (filmId: string) => void;
  closeLogModal: () => void;
  toast: string | null;
  showToast: (msg: string) => void;
  immersiveReader: boolean;
  setImmersiveReader: (v: boolean) => void;
}

const BinAppContext = createContext<BinContextValue | null>(null);

export function BinAppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("pt");
  const [theme, setThemeState] = useState<BinTheme>("cinema");
  const [userCountry, setUserCountry] = useState<string>("BR");
  const [radarFilms, setRadarFilms] = useState<string[]>(["elefantes-na-nevoa", "king-2026"]);
  const [diaryLogs, setDiaryLogs] = useState<Record<string, DiaryLog>>({});
  const [logModalFilmId, setLogModalFilmId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [immersiveReader, setImmersiveReader] = useState<boolean>(false);

  useEffect(() => {
    try {
      const savedLocale = localStorage.getItem("bin.locale") as Locale | null;
      if (savedLocale && DICTIONARIES[savedLocale]) setLocaleState(savedLocale);
      const savedTheme = localStorage.getItem("bin.theme") as BinTheme | null;
      if (savedTheme) setThemeState(savedTheme);
      const savedRadar = localStorage.getItem("bin.radar");
      if (savedRadar) setRadarFilms(JSON.parse(savedRadar));
      const savedLogs = localStorage.getItem("bin.diary");
      if (savedLogs) setDiaryLogs(JSON.parse(savedLogs));
    } catch {
      // ignore storage errors
    }
  }, []);

  const meta = getLocaleMeta(locale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = meta.dir;
    document.documentElement.setAttribute("data-theme", theme);
  }, [locale, meta.dir, theme]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((curr) => (curr === msg ? null : curr)), 3200);
  };

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    try {
      localStorage.setItem("bin.locale", l);
    } catch {
      // ignore
    }
  };

  const setTheme = (t: BinTheme) => {
    setThemeState(t);
    try {
      localStorage.setItem("bin.theme", t);
    } catch {
      // ignore
    }
  };

  const toggleRadar = (filmId: string) => {
    setRadarFilms((prev) => {
      const exists = prev.includes(filmId);
      const next = exists ? prev.filter((id) => id !== filmId) : [...prev, filmId];
      try {
        localStorage.setItem("bin.radar", JSON.stringify(next));
      } catch {
        // ignore
      }
      showToast(
        exists
          ? locale === "pt"
            ? "Removido do Radar de Chegada"
            : "Removed from Arrival Radar"
          : locale === "pt"
          ? `Radar de Chegada ativado para ${userCountry}`
          : `Arrival Radar armed for ${userCountry}`
      );
      return next;
    });
  };

  const saveDiaryLog = (log: DiaryLog) => {
    setDiaryLogs((prev) => {
      const next = { ...prev, [log.filmId]: log };
      try {
        localStorage.setItem("bin.diary", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    setLogModalFilmId(null);
    showToast(DICTIONARIES[locale].savedToast);
  };

  return (
    <BinAppContext.Provider
      value={{
        locale,
        setLocale,
        dict: DICTIONARIES[locale],
        dir: meta.dir,
        theme,
        setTheme,
        userCountry,
        setUserCountry,
        radarFilms,
        toggleRadar,
        diaryLogs,
        saveDiaryLog,
        logModalFilmId,
        openLogModal: (id) => setLogModalFilmId(id),
        closeLogModal: () => setLogModalFilmId(null),
        toast,
        showToast,
        immersiveReader,
        setImmersiveReader
      }}
    >
      {children}
    </BinAppContext.Provider>
  );
}

export function useBinApp() {
  const ctx = useContext(BinAppContext);
  if (!ctx) throw new Error("useBinApp must be used inside BinAppProvider");
  return ctx;
}
