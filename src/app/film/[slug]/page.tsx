"use client";

import React, { useState } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import {
  ArrowLeft,
  Bell,
  BellRing,
  Bot,
  Calendar,
  Flag,
  Flame,
  Globe2,
  Languages,
  MapPin,
  ShieldCheck,
  Star
} from "lucide-react";
import { SEED_FILMS } from "@/data/films";
import { computeCannonShot } from "@/lib/cannonShot";
import { useBinApp } from "@/components/BinAppContext";

export default function FilmDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug;
  const film = SEED_FILMS.find((f) => f.slug === slug);
  const { locale, dict, userCountry, radarFilms, toggleRadar, diaryLogs, openLogModal, showToast } =
    useBinApp();

  const [translatedIds, setTranslatedIds] = useState<Record<string, boolean>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [arrivalSubmitted, setArrivalSubmitted] = useState(false);

  if (!film) return notFound();

  const cannon = computeCannonShot(film);
  const isPt = locale === "pt" || locale === "es";
  const title = film.titles[locale] ?? film.originalTitle;
  const armed = radarFilms.includes(film.id);
  const myLog = diaryLogs[film.id];

  // Closest geocultural affinity if user already rated
  const closestCountry = myLog
    ? [...film.geoculturalRatings].sort(
        (a, b) => Math.abs(a.avg - myLog.rating) - Math.abs(b.avg - myLog.rating)
      )[0]
    : null;

  return (
    <div className="space-y-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--bin-muted)] hover:text-[#F2A93B]"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{dict.navHome}</span>
      </Link>

      {/* Film Hero */}
      <section
        className={`rounded-3xl p-6 sm:p-8 border border-[#F4EBDD]/15 bg-gradient-to-br ${film.accentGradient} text-[#F4EBDD] shadow-2xl`}
      >
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {cannon.isCannonShot && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#D4553A] text-[#F4EBDD]">
              <Flame className="w-3.5 h-3.5" />
              {dict.cannonBadge} · {cannon.simultaneousCountriesCount}+ {dict.territoriesSimultaneous}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-black/35 text-[#F2A93B]">
            <ShieldCheck className="w-3.5 h-3.5" />
            {film.licenseCode} · ai_allowed=true
          </span>
        </div>

        <h1 className="font-serif font-bold text-3xl sm:text-4xl">{title}</h1>
        <p className="text-sm text-[#F4EBDD]/80 mt-1">
          {film.originalTitle} · {film.year} · {film.director} · {film.originLabels}
        </p>

        <p className="mt-4 text-sm sm:text-base text-[#F4EBDD]/90 max-w-3xl leading-relaxed">
          {isPt ? film.synopsisPt : film.synopsisEn}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => openLogModal(film.id)}
            className="px-4 py-2.5 rounded-xl text-sm font-bold bg-[#F2A93B] text-[#1B1410] hover:brightness-110 transition flex items-center gap-2"
          >
            <Star className="w-4 h-4" />
            {myLog ? `Sua avaliação: ★ ${myLog.rating.toFixed(1)}` : dict.rateIn3Taps}
          </button>

          <button
            type="button"
            onClick={() => toggleRadar(film.id)}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition flex items-center gap-2 ${
              armed
                ? "bg-[#1F6F5C] border-[#1F6F5C] text-[#F4EBDD]"
                : "bg-black/30 border-[#F4EBDD]/30 hover:border-[#F2A93B]"
            }`}
          >
            {armed ? <BellRing className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
            {armed ? `${dict.radarActive} (${userCountry})` : `${dict.watchRadar} (${userCountry})`}
          </button>

          <button
            type="button"
            onClick={() => {
              setArrivalSubmitted(true);
              showToast(`Sinal comunitário «Chegou em ${userCountry}» enviado para moderação!`);
            }}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-black/30 border border-[#F4EBDD]/25 hover:border-[#F2A93B] flex items-center gap-2"
          >
            <MapPin className="w-4 h-4 text-[#F2A93B]" />
            {arrivalSubmitted ? `Sinal enviado (${userCountry})` : dict.arrivedInMyCountry}
          </button>
        </div>
      </section>

      {/* Geocultural Thermometer + Release Windows */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bin-card rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif font-bold text-xl flex items-center gap-2">
              <Globe2 className="w-5 h-5 text-[#F2A93B]" />
              <span>{dict.geoculturalTitle}</span>
            </h2>
            <span className="text-xs px-2.5 py-1 rounded-lg bg-[#1F6F5C]/25 text-[#F2A93B] font-bold">
              {dict.humanAvg}: ★ {film.humanRatingAvg.toFixed(2)}
            </span>
          </div>

          <p className="text-xs text-[var(--bin-muted)]">{dict.aiNoteIsolated}.</p>

          {closestCountry && myLog && (
            <div className="p-3 rounded-xl bg-[#1F6F5C]/20 border border-[#1F6F5C]/50 text-xs">
              Sua nota (<strong>★ {myLog.rating.toFixed(1)}</strong>) está mais próxima da recepção de{" "}
              <strong className="text-[#F2A93B]">{closestCountry.countryLabel}</strong> (★{" "}
              {closestCountry.avg.toFixed(2)}).
            </div>
          )}

          <div className="space-y-3">
            {film.geoculturalRatings.map((item) => (
              <div
                key={item.countryCode}
                className="p-3.5 rounded-2xl bg-[var(--bin-bg)] border border-[var(--bin-border)]"
              >
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span>
                    {item.countryLabel}{" "}
                    <span className="text-xs font-normal text-[var(--bin-muted)]">· {item.countLabel}</span>
                  </span>
                  <span className="text-[#F2A93B]">★ {item.avg.toFixed(2)}</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[var(--bin-surface-2)] mt-2 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#D4553A] to-[#F2A93B]"
                    style={{ width: `${(item.avg / 5) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-[var(--bin-muted)] mt-1.5">{item.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Asynchronous Release Windows */}
        <div className="bin-card rounded-3xl p-6 space-y-4">
          <h2 className="font-serif font-bold text-xl flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#F2A93B]" />
            <span>{dict.releaseWindows}</span>
          </h2>
          <p className="text-xs text-[var(--bin-muted)]">
            Modelagem 1 filme → N territórios (`film_release_windows`), sem enterrar filmes do Sul Global por data única de produção.
          </p>

          <div className="space-y-3">
            {film.releaseWindows.map((win, idx) => (
              <div
                key={`${win.countryCode}-${idx}`}
                className="p-3.5 rounded-2xl bg-[var(--bin-bg)] border border-[var(--bin-border)] flex flex-col gap-1"
              >
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span>{isPt ? win.countryNamePt : win.countryNameEn}</span>
                  <span className="text-xs text-[#F2A93B]">
                    {win.releaseDate ?? "Sem data confirmada"}
                  </span>
                </div>
                <div className="text-xs text-[var(--bin-muted)]">
                  {win.venueOrPlatform} · <strong>{win.distributor}</strong>
                </div>
                <div className="text-xs text-[#1F6F5C] font-medium mt-0.5">{win.statusLabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Historical Context + Consensus/Dissent */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bin-card rounded-3xl p-6 space-y-3">
          <h2 className="font-serif font-bold text-xl">
            {isPt ? "Contexto Histórico e de Mercado (Com Fontes)" : "Verified Historical & Market Context"}
          </h2>
          <p className="text-sm text-[var(--bin-muted)] leading-relaxed">
            {isPt ? film.historicalContextPt : film.historicalContextEn}
          </p>
          <div className="pt-2 flex flex-wrap gap-2">
            {film.contextSources.map((s) => (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs px-3 py-1 rounded-full bg-[var(--bin-bg)] border border-[var(--bin-border)] text-[#F2A93B] hover:underline"
              >
                Fonte: {s.label} ↗
              </a>
            ))}
          </div>
        </div>

        <div className="bin-card rounded-3xl p-6 space-y-4">
          <h2 className="font-serif font-bold text-xl">{dict.consensusTitle}</h2>
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#1F6F5C]">{dict.prosLabel}</h3>
            <ul className="list-disc ps-5 text-sm text-[var(--bin-muted)] space-y-1">
              {film.consensusProsPt.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#D4553A]">{dict.consLabel}</h3>
            <ul className="list-disc ps-5 text-sm text-[var(--bin-muted)] space-y-1">
              {film.consensusConsPt.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Transparent Reviews (Human vs AI strictly labeled) */}
      <section className="space-y-4">
        <h2 className="font-serif font-bold text-2xl">
          {isPt ? "Críticas e Notas Editoriais (Transparência Total)" : "Reviews & Editorial Notes (Full Transparency)"}
        </h2>

        {film.reviews.length === 0 ? (
          <div className="bin-card rounded-2xl p-5 text-sm text-[var(--bin-muted)]">
            {isPt
              ? "Seja o primeiro a registrar sua crítica humana neste filme usando o botão «Registrar em 3 toques»."
              : "Be the first to log a human review for this film using the 'Log in 3 taps' button."}
          </div>
        ) : (
          <div className="space-y-4">
            {film.reviews.map((rev) => {
              const translated = Boolean(translatedIds[rev.id]);
              const altText =
                rev.bodyTranslations[locale] ??
                rev.bodyTranslations.en ??
                rev.bodyOriginal;
              const isFlagged = Boolean(flaggedIds[rev.id]);
              return (
                <article key={rev.id} className="bin-card rounded-2xl p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {rev.authorKind === "ai_critic" && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-[#F2A93B]/20 text-[#F2A93B] border border-[#F2A93B]/40">
                          <Bot className="w-3.5 h-3.5" />
                          {dict.aiEditorialBadge} · {rev.aiRobotName}
                        </span>
                      )}
                      <span className="text-xs text-[var(--bin-muted)]">{rev.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setTranslatedIds((prev) => ({ ...prev, [rev.id]: !prev[rev.id] }))
                        }
                        className="text-xs px-2.5 py-1 rounded-lg bg-[var(--bin-bg)] border border-[var(--bin-border)] hover:border-[#F2A93B] flex items-center gap-1"
                      >
                        <Languages className="w-3.5 h-3.5 text-[#F2A93B]" />
                        {translated ? dict.viewOriginal : dict.translateReview}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setFlaggedIds((prev) => ({ ...prev, [rev.id]: true }));
                          showToast(dict.flaggedSuccess);
                        }}
                        className="text-xs px-2.5 py-1 rounded-lg bg-[var(--bin-bg)] border border-[var(--bin-border)] hover:border-[#D4553A] flex items-center gap-1"
                      >
                        <Flag className="w-3.5 h-3.5 text-[#D4553A]" />
                        {isFlagged ? "Sinalizado" : dict.flagInaccuracy}
                      </button>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed">
                    {translated ? altText : rev.bodyOriginal}
                  </p>

                  {rev.sources && rev.sources.length > 0 && (
                    <div className="text-xs text-[var(--bin-muted)] pt-2 border-t border-[var(--bin-border)]">
                      Fontes verificadas:{" "}
                      {rev.sources.map((s) => (
                        <a
                          key={s.url}
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#F2A93B] hover:underline"
                        >
                          {s.label}
                        </a>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
