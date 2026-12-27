"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Compass,
  Film as FilmIcon,
  Globe2,
  Home,
  Palette,
  Plus,
  Sparkles,
  Star,
  X
} from "lucide-react";
import { useBinApp, type BinTheme } from "./BinAppContext";
import { LOCALES, type Locale } from "@/lib/i18n";
import { SEED_FILMS } from "@/data/films";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    locale,
    setLocale,
    dict,
    theme,
    setTheme,
    userCountry,
    setUserCountry,
    logModalFilmId,
    openLogModal,
    closeLogModal,
    diaryLogs,
    saveDiaryLog,
    toast,
    immersiveReader
  } = useBinApp();

  const [selectedFilmId, setSelectedFilmId] = useState<string>(SEED_FILMS[0].id);
  const [rating, setRating] = useState<number>(4);
  const [rewatch, setRewatch] = useState<boolean>(false);
  const [spoiler, setSpoiler] = useState<boolean>(false);
  const [note, setNote] = useState<string>("");

  const activeFilmId = logModalFilmId === "__picker__" ? selectedFilmId : logModalFilmId;
  const modalFilm = SEED_FILMS.find((f) => f.id === activeFilmId) ?? SEED_FILMS[0];

  const navItems = [
    { href: "/", label: dict.navHome, icon: Home },
    { href: "/gsff", label: dict.navGsff, icon: Sparkles },
    { href: "/revista", label: dict.navRevista, icon: BookOpen }
  ];

  const handleSave = () => {
    saveDiaryLog({
      filmId: modalFilm.id,
      rating,
      rewatch,
      spoiler,
      note,
      loggedAt: new Date().toISOString().slice(0, 10)
    });
    setNote("");
  };

  return (
    <div className="min-h-screen flex flex-col pb-24 md:pb-12">
      {/* Top App Header — hidden in Moka-style immersive reader mode */}
      {!immersiveReader && (
        <header className="sticky top-0 z-40 backdrop-blur-md border-b border-[var(--bin-border)] bg-[var(--bin-bg)]/90">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-[#2A1F19] border border-[#F2A93B]/60 flex items-center justify-center shadow-sm">
                <span className="font-serif font-bold text-lg text-[#F4EBDD] tracking-tight">Bin</span>
              </div>
              <div className="leading-tight">
                <div className="font-serif font-bold text-base flex items-center gap-1.5">
                  <span>Bin</span>
                  <span className="text-[11px] font-sans font-semibold px-1.5 py-0.5 rounded bg-[#F2A93B]/20 text-[#F2A93B]">
                    binxd.com · v0.1
                  </span>
                </div>
                <p className="text-[11px] text-[var(--bin-muted)] hidden sm:block">{dict.tagline}</p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3.5 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition ${
                      active
                        ? "bg-[#F2A93B] text-[#1B1410] font-semibold"
                        : "hover:bg-[var(--bin-surface)] text-[var(--bin-text)]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => openLogModal("__picker__")}
                className="ms-2 px-3.5 py-2 rounded-xl text-sm font-semibold bg-[#D4553A] text-[#F4EBDD] hover:brightness-110 transition flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>{dict.rateIn3Taps}</span>
              </button>
            </nav>

            {/* Controls: 8 Languages (with RTL) + Moka Theme Switcher + Country */}
            <div className="flex items-center gap-2">
              <label className="sr-only" htmlFor="country-select">País</label>
              <select
                id="country-select"
                value={userCountry}
                onChange={(e) => setUserCountry(e.target.value)}
                className="hidden sm:block text-xs rounded-lg px-2 py-1.5 bg-[var(--bin-surface)] border border-[var(--bin-border)] text-[var(--bin-text)]"
                title="Território do Radar de Chegada"
              >
                <option value="BR">BR · Brasil</option>
                <option value="IN">IN · Índia</option>
                <option value="CN">CN · China</option>
                <option value="IR">IR · Irã</option>
                <option value="TR">TR · Turquia</option>
                <option value="EG">EG · Egito</option>
                <option value="MX">MX · México</option>
                <option value="UY">UY · Uruguai</option>
              </select>

              <div className="flex items-center gap-1 bg-[var(--bin-surface)] border border-[var(--bin-border)] rounded-lg px-2 py-1">
                <Globe2 className="w-3.5 h-3.5 text-[#F2A93B]" />
                <select
                  aria-label="Language"
                  value={locale}
                  onChange={(e) => setLocale(e.target.value as Locale)}
                  className="bg-transparent text-xs font-medium text-[var(--bin-text)] focus:outline-none cursor-pointer"
                >
                  {LOCALES.map((l) => (
                    <option key={l.code} value={l.code} className="bg-[#1B1410] text-[#F4EBDD]">
                      {l.nativeName} {l.dir === "rtl" ? "(RTL)" : ""}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() => {
                  const order: BinTheme[] = ["cinema", "sepia", "contrast"];
                  const next = order[(order.indexOf(theme) + 1) % order.length];
                  setTheme(next);
                }}
                title={`${dict.themeCinema} / ${dict.themeSepia} / ${dict.themeContrast}`}
                className="p-2 rounded-lg bg-[var(--bin-surface)] border border-[var(--bin-border)] hover:border-[#F2A93B] transition"
              >
                <Palette className="w-4 h-4 text-[#F2A93B]" />
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 pt-6">{children}</main>

      {/* Footer */}
      {!immersiveReader && (
        <footer className="max-w-6xl w-full mx-auto px-4 mt-14 pt-6 border-t border-[var(--bin-border)] text-xs text-[var(--bin-muted)] flex flex-col sm:flex-row justify-between gap-2">
          <div>
            <strong className="text-[var(--bin-text)]">Bin (binxd.com)</strong> · Protótipo Experimental v0.1 ·
            Catálogo aberto Wikidata CC0 + Festivais do Sul Global (`ai_allowed = true`, zero dependência TMDB).
          </div>
          <div>
            8 idiomas com RTL nativo · Inspiração tátil Moka Reader · Casa digital do GSFF.
          </div>
        </footer>
      )}

      {/* Mobile Fixed Bottom Navigation (PWA Native Feel) */}
      {!immersiveReader && (
        <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[var(--bin-surface)]/95 backdrop-blur-md border-t border-[var(--bin-border)] px-2 py-2">
          <div className="grid grid-cols-5 items-center text-[11px]">
            <Link
              href="/"
              className={`flex flex-col items-center gap-0.5 py-1 ${
                pathname === "/" ? "text-[#F2A93B] font-semibold" : "text-[var(--bin-muted)]"
              }`}
            >
              <Home className="w-5 h-5" />
              <span>{dict.navHome}</span>
            </Link>
            <Link
              href="/film/elefantes-na-nevoa"
              className={`flex flex-col items-center gap-0.5 py-1 ${
                pathname.startsWith("/film") ? "text-[#F2A93B] font-semibold" : "text-[var(--bin-muted)]"
              }`}
            >
              <Compass className="w-5 h-5" />
              <span>{dict.navExplore}</span>
            </Link>
            <button
              type="button"
              onClick={() => openLogModal("__picker__")}
              className="flex flex-col items-center -mt-5"
            >
              <span className="w-12 h-12 rounded-2xl bg-[#F2A93B] text-[#1B1410] flex items-center justify-center shadow-lg border-2 border-[var(--bin-bg)]">
                <Plus className="w-6 h-6 stroke-[2.5]" />
              </span>
              <span className="mt-1 text-[10px] font-semibold text-[#F2A93B]">{dict.navLog}</span>
            </button>
            <Link
              href="/gsff"
              className={`flex flex-col items-center gap-0.5 py-1 ${
                pathname === "/gsff" ? "text-[#F2A93B] font-semibold" : "text-[var(--bin-muted)]"
              }`}
            >
              <Sparkles className="w-5 h-5" />
              <span>GSFF</span>
            </Link>
            <Link
              href="/revista"
              className={`flex flex-col items-center gap-0.5 py-1 ${
                pathname === "/revista" ? "text-[#F2A93B] font-semibold" : "text-[var(--bin-muted)]"
              }`}
            >
              <BookOpen className="w-5 h-5" />
              <span>Revista</span>
            </Link>
          </div>
        </nav>
      )}

      {/* 3-Tap Logging Bottom-Sheet Modal (Optimistic UI) */}
      {logModalFilmId && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-[var(--bin-surface)] border border-[var(--bin-border)] p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FilmIcon className="w-5 h-5 text-[#F2A93B]" />
                <h2 className="font-serif font-bold text-lg">{dict.rateIn3Taps}</h2>
              </div>
              <button
                type="button"
                onClick={closeLogModal}
                className="p-1.5 rounded-lg hover:bg-[var(--bin-surface-2)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Step 1: Film Selector */}
            <div className="mb-4">
              <label className="text-xs uppercase tracking-wider text-[var(--bin-muted)] block mb-1.5">
                1 · Filme
              </label>
              <select
                value={modalFilm.id}
                onChange={(e) => setSelectedFilmId(e.target.value)}
                disabled={logModalFilmId !== "__picker__"}
                className="w-full rounded-xl px-3 py-2.5 bg-[var(--bin-bg)] border border-[var(--bin-border)] text-sm font-medium"
              >
                {SEED_FILMS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.titles[locale] ?? f.originalTitle} ({f.year})
                  </option>
                ))}
              </select>
            </div>

            {/* Step 2: Half-Star Rating (0.5 to 5.0) */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs uppercase tracking-wider text-[var(--bin-muted)]">
                  2 · Nota (meias estrelas)
                </label>
                <span className="text-sm font-bold text-[#F2A93B] flex items-center gap-1">
                  <Star className="w-4 h-4 fill-[#F2A93B]" /> {rating.toFixed(1)} / 5.0
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {[0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setRating(val)}
                    className={`py-2 rounded-xl text-xs font-bold border transition ${
                      rating === val
                        ? "bg-[#F2A93B] text-[#1B1410] border-[#F2A93B]"
                        : "bg-[var(--bin-bg)] border-[var(--bin-border)] hover:border-[#F2A93B]/60"
                    }`}
                  >
                    ★ {val.toFixed(1)}
                  </button>
                ))}
              </div>
              <div className="flex gap-3 mt-3 text-xs">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rewatch}
                    onChange={(e) => setRewatch(e.target.checked)}
                    className="accent-[#F2A93B]"
                  />
                  <span>{dict.rewatch}</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={spoiler}
                    onChange={(e) => setSpoiler(e.target.checked)}
                    className="accent-[#D4553A]"
                  />
                  <span>{dict.spoiler}</span>
                </label>
              </div>
            </div>

            {/* Optional quick review */}
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              placeholder={
                locale === "pt"
                  ? "Impressão rápida ou crítica (opcional)..."
                  : "Quick note or review (optional)..."
              }
              className="w-full rounded-xl p-3 text-sm bg-[var(--bin-bg)] border border-[var(--bin-border)] mb-4 focus:outline-none focus:border-[#F2A93B]"
            />

            {/* Step 3: Save */}
            <button
              type="button"
              onClick={handleSave}
              className="w-full py-3 rounded-xl font-bold text-sm bg-[#F2A93B] text-[#1B1410] hover:brightness-110 transition"
            >
              3 · {dict.saveDiary}
            </button>

            {diaryLogs[modalFilm.id] && (
              <p className="text-[11px] text-center text-[var(--bin-muted)] mt-2">
                Último registro salvo: ★ {diaryLogs[modalFilm.id].rating.toFixed(1)} em{" "}
                {diaryLogs[modalFilm.id].loggedAt}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Toast Feedback */}
      {toast && (
        <div className="fixed bottom-24 md:bottom-6 end-4 z-50 px-4 py-2.5 rounded-xl bg-[#1F6F5C] text-[#F4EBDD] text-sm font-semibold shadow-xl border border-[#F4EBDD]/20">
          {toast}
        </div>
      )}
    </div>
  );
}
