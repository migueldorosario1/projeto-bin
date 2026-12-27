"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  BellRing,
  BookOpen,
  Flame,
  Globe2,
  ShieldCheck,
  Sparkles,
  Star
} from "lucide-react";
import { SEED_FILMS } from "@/data/films";
import { rankMostTalkedAbout } from "@/lib/cannonShot";
import { useBinApp } from "@/components/BinAppContext";

export default function HomePage() {
  const { locale, dict, userCountry, radarFilms, toggleRadar, diaryLogs, openLogModal } =
    useBinApp();

  const ranked = rankMostTalkedAbout(SEED_FILMS);
  const cannonFilms = ranked.filter((f) => f.cannon.isCannonShot);
  const catalogFilms = ranked.filter((f) => !f.cannon.isCannonShot);
  const isPt = locale === "pt" || locale === "es";

  return (
    <div className="space-y-10">
      {/* HERO — Manifesto + Vitrine Nº 1: Tiro de Canhão */}
      <section className="rounded-3xl p-6 sm:p-8 border border-[#F2A93B]/35 bg-gradient-to-br from-[#2A1F19] via-[#1B1410] to-[#1F3A32]/60 shadow-2xl">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#D4553A] text-[#F4EBDD]">
            <Flame className="w-3.5 h-3.5" />
            {dict.cannonBadge}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[var(--bin-surface)] border border-[var(--bin-border)] text-[#F2A93B]">
            <ShieldCheck className="w-3.5 h-3.5" />
            Wikidata CC0 · Zero TMDB na IA
          </span>
        </div>

        <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#F4EBDD] max-w-4xl leading-tight">
          {dict.cannonTitle}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#F4EBDD]/80 max-w-3xl leading-relaxed">
          {dict.cannonSubtitle}
        </p>

        {/* Cannon Shot Top Showcase Grid */}
        <div className="mt-7 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {cannonFilms.map((film, idx) => {
            const title = film.titles[locale] ?? film.originalTitle;
            const armed = radarFilms.includes(film.id);
            const myLog = diaryLogs[film.id];
            return (
              <article
                key={film.id}
                className={`rounded-2xl p-5 border border-[#F4EBDD]/15 bg-gradient-to-br ${film.accentGradient} flex flex-col justify-between gap-4 shadow-xl`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-[#F2A93B] text-[#1B1410]">
                      #{idx + 1} · {film.cannon.simultaneousCountriesCount}+ {dict.territoriesSimultaneous}
                    </span>
                    <span className="text-xs font-semibold text-[#F4EBDD]/90 flex items-center gap-1 bg-black/35 px-2.5 py-1 rounded-lg">
                      <Star className="w-3.5 h-3.5 fill-[#F2A93B] text-[#F2A93B]" />
                      {film.humanRatingAvg.toFixed(2)} ({film.humanRatingsCount.toLocaleString("pt-BR")})
                    </span>
                  </div>

                  <Link href={`/film/${film.slug}`} className="group block">
                    <h2 className="font-serif font-bold text-2xl text-[#F4EBDD] group-hover:text-[#F2A93B] transition">
                      {title} <span className="text-base font-normal opacity-75">({film.year})</span>
                    </h2>
                  </Link>
                  <p className="text-xs text-[#F2A93B] font-medium mt-1">
                    {film.director} · {film.originLabels}
                  </p>
                  <p className="text-sm text-[#F4EBDD]/90 mt-3 leading-relaxed">
                    {isPt ? film.boxOfficeNotePt : film.boxOfficeNoteEn}
                  </p>
                </div>

                {/* Interactive App Actions */}
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#F4EBDD]/15">
                  <button
                    type="button"
                    onClick={() => openLogModal(film.id)}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#F2A93B] text-[#1B1410] hover:brightness-110 transition flex items-center gap-1.5"
                  >
                    <Star className="w-3.5 h-3.5" />
                    {myLog ? `Sua nota: ★ ${myLog.rating.toFixed(1)}` : dict.rateIn3Taps}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleRadar(film.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 ${
                      armed
                        ? "bg-[#1F6F5C] text-[#F4EBDD] border-[#1F6F5C]"
                        : "bg-black/30 text-[#F4EBDD] border-[#F4EBDD]/25 hover:border-[#F2A93B]"
                    }`}
                  >
                    {armed ? <BellRing className="w-3.5 h-3.5" /> : <Bell className="w-3.5 h-3.5" />}
                    {armed ? `${dict.radarActive} (${userCountry})` : dict.watchRadar}
                  </button>
                  <Link
                    href={`/film/${film.slug}`}
                    className="ms-auto px-3 py-2 rounded-xl text-xs font-semibold text-[#F4EBDD] hover:text-[#F2A93B] flex items-center gap-1"
                  >
                    <span>{isPt ? "Ficha & Termômetro" : "Full Sheet"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* LAUNCHPAD STRIP: GSFF 685 + Revista Bin Edição nº 1 */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Link
          href="/gsff"
          className="bin-card rounded-3xl p-6 flex flex-col justify-between gap-4 group"
        >
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#1F6F5C] uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Plataforma de Lançamento · FilmFreeway Opt-In Legal</span>
            </div>
            <h2 className="font-serif font-bold text-2xl group-hover:text-[#F2A93B] transition">
              {dict.gsffHeroTitle}
            </h2>
            <p className="mt-2 text-sm text-[var(--bin-muted)] leading-relaxed">
              {dict.gsffHeroSub}
            </p>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-[var(--bin-border)] text-xs font-semibold">
            <span className="text-[#F2A93B]">685 inscrições · 100% respondidos toda semana</span>
            <span className="inline-flex items-center gap-1 text-[var(--bin-text)] group-hover:translate-x-1 transition">
              Abrir Portal GSFF <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>

        <Link
          href="/revista"
          className="bin-card rounded-3xl p-6 flex flex-col justify-between gap-4 group"
        >
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#D4553A] uppercase tracking-wider mb-2">
              <BookOpen className="w-4 h-4" />
              <span>{dict.readingMode} · Inspiração Moka Reader</span>
            </div>
            <h2 className="font-serif font-bold text-2xl group-hover:text-[#F2A93B] transition">
              {dict.revistaTitle} — {dict.revistaEdition1}
            </h2>
            <p className="mt-2 text-sm text-[var(--bin-muted)] leading-relaxed">
              {isPt
                ? "Manifesto «Breaking colonial chains: a cry for freedom» (Priscila Miranda do Rosário), especial GSFF e caderno de mini-resenhas para todos os filmes inscritos mediante autorização expressa."
                : "Founding manifesto 'Breaking colonial chains: a cry for freedom' (Priscila Miranda do Rosário), GSFF feature, and opt-in mini-reviews for every submitted film."}
            </p>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-[var(--bin-border)] text-xs font-semibold">
            <span className="text-[#D4553A]">Opt-in expresso obrigatório antes de publicar</span>
            <span className="inline-flex items-center gap-1 text-[var(--bin-text)] group-hover:translate-x-1 transition">
              Ler Edição nº 1 <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>
      </section>

      {/* GLOBAL SOUTH CATALOG — Asynchronous Discovery */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-serif font-bold text-2xl flex items-center gap-2">
              <Globe2 className="w-5 h-5 text-[#F2A93B]" />
              <span>
                {isPt
                  ? "Referências do Sul Global · Catálogo Aberto (Wikidata CC0)"
                  : "Global South Benchmarks · Open Catalog (Wikidata CC0)"}
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-[var(--bin-muted)] mt-1">
              {isPt
                ? "Sem timeline chata de piadas em inglês: foco em contexto, notas segmentadas por país e pontes entre 8 idiomas."
                : "No repetitive English one-liner feed: context, country-segmented ratings, and bridges across 8 native languages."}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {catalogFilms.map((film) => {
            const title = film.titles[locale] ?? film.originalTitle;
            const myLog = diaryLogs[film.id];
            return (
              <article key={film.id} className="bin-card rounded-2xl p-5 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--bin-muted)] mb-2">
                    <span className="font-semibold text-[#F2A93B]">
                      {isPt ? film.badgeTextPt : film.badgeTextEn}
                    </span>
                    <span className="font-bold text-[var(--bin-text)]">★ {film.humanRatingAvg.toFixed(2)}</span>
                  </div>
                  <Link href={`/film/${film.slug}`}>
                    <h3 className="font-serif font-bold text-xl hover:text-[#F2A93B] transition">
                      {title} ({film.year})
                    </h3>
                  </Link>
                  <p className="text-xs text-[var(--bin-muted)] mt-0.5">
                    {film.director} · {film.originLabels} · {film.wikidataQid}
                  </p>
                  <p className="text-sm text-[var(--bin-muted)] mt-2.5 leading-relaxed">
                    {isPt ? film.synopsisPt : film.synopsisEn}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[var(--bin-border)]">
                  <button
                    type="button"
                    onClick={() => openLogModal(film.id)}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[var(--bin-surface-2)] hover:bg-[#F2A93B] hover:text-[#1B1410] transition"
                  >
                    {myLog ? `★ ${myLog.rating.toFixed(1)}` : dict.rateIn3Taps}
                  </button>
                  <Link
                    href={`/film/${film.slug}`}
                    className="text-xs font-semibold text-[#F2A93B] hover:underline flex items-center gap-1"
                  >
                    <span>{isPt ? "Abrir ficha" : "Open film"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
