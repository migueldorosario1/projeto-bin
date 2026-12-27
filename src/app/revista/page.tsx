"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ExternalLink,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Minus,
  Palette,
  Plus,
  ShieldCheck
} from "lucide-react";
import {
  GSFF_MINIREVIEW_BLUEPRINTS,
  REVISTA_ARTICLES,
  REVISTA_EDITION_1
} from "@/data/revista";
import { useBinApp, type BinTheme } from "@/components/BinAppContext";

export default function RevistaBinPage() {
  const { locale, dict, theme, setTheme, immersiveReader, setImmersiveReader } = useBinApp();
  const [fontSize, setFontSize] = useState<number>(18);
  const [activeArticleId, setActiveArticleId] = useState<string>(REVISTA_ARTICLES[0].id);

  const isPt = locale === "pt" || locale === "es";
  const article = REVISTA_ARTICLES.find((a) => a.id === activeArticleId) ?? REVISTA_ARTICLES[0];

  useEffect(() => {
    return () => setImmersiveReader(false);
  }, [setImmersiveReader]);

  return (
    <div className="space-y-8">
      {/* Moka-Reader-Inspired Sticky Reading Toolbar */}
      <div className="sticky top-2 z-30 rounded-2xl p-3 bg-[var(--bin-surface)]/95 backdrop-blur-md border border-[var(--bin-border)] flex flex-wrap items-center justify-between gap-3 shadow-lg">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#F2A93B]" />
          <div className="leading-tight">
            <div className="font-serif font-bold text-sm sm:text-base">{dict.revistaTitle}</div>
            <div className="text-[11px] text-[var(--bin-muted)]">
              {isPt ? REVISTA_EDITION_1.titlePt : REVISTA_EDITION_1.titleEn}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* Font size A- / A+ */}
          <div className="flex items-center rounded-xl border border-[var(--bin-border)] bg-[var(--bin-bg)] overflow-hidden">
            <button
              type="button"
              onClick={() => setFontSize((s) => Math.max(15, s - 1))}
              className="px-2.5 py-1.5 hover:bg-[var(--bin-surface-2)]"
              aria-label="Diminuir fonte"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 font-mono">{fontSize}px</span>
            <button
              type="button"
              onClick={() => setFontSize((s) => Math.min(24, s + 1))}
              className="px-2.5 py-1.5 hover:bg-[var(--bin-surface-2)]"
              aria-label="Aumentar fonte"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 3 Moka-inspired reading themes */}
          <div className="flex items-center gap-1 rounded-xl border border-[var(--bin-border)] bg-[var(--bin-bg)] p-1">
            <Palette className="w-3.5 h-3.5 text-[#F2A93B] ms-1" />
            {(
              [
                { id: "cinema", label: dict.themeCinema },
                { id: "sepia", label: dict.themeSepia },
                { id: "contrast", label: dict.themeContrast }
              ] as Array<{ id: BinTheme; label: string }>
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                className={`px-2 py-1 rounded-lg transition ${
                  theme === t.id
                    ? "bg-[#F2A93B] text-[#1B1410] font-bold"
                    : "text-[var(--bin-muted)] hover:text-[var(--bin-text)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Immersive Mode Toggle */}
          <button
            type="button"
            onClick={() => setImmersiveReader(!immersiveReader)}
            className={`px-3 py-1.5 rounded-xl font-semibold border transition flex items-center gap-1.5 ${
              immersiveReader
                ? "bg-[#1F6F5C] text-[#F4EBDD] border-[#1F6F5C]"
                : "bg-[var(--bin-bg)] border-[var(--bin-border)] hover:border-[#F2A93B]"
            }`}
          >
            {immersiveReader ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{immersiveReader ? "Sair do Foco" : dict.readingMode}</span>
          </button>
        </div>
      </div>

      {/* Issue #1 Article Switcher */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {REVISTA_ARTICLES.map((art) => {
          const active = art.id === article.id;
          return (
            <button
              key={art.id}
              type="button"
              onClick={() => setActiveArticleId(art.id)}
              className={`text-start rounded-2xl p-5 border transition ${
                active
                  ? "bg-[var(--bin-surface)] border-[#F2A93B] shadow-lg"
                  : "bg-[var(--bin-surface)]/50 border-[var(--bin-border)] hover:border-[#F2A93B]/50"
              }`}
            >
              <div className="text-xs font-bold uppercase tracking-wider text-[#F2A93B]">
                {isPt ? art.kickerPt : art.kickerEn}
              </div>
              <div className="font-serif font-bold text-lg mt-1">
                {isPt ? art.titlePt : art.titleEn}
              </div>
              <div className="text-xs text-[var(--bin-muted)] mt-1">
                {art.author} · {art.date} · {art.readTimeMin} min
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Editorial Reading Canvas (Moka Reader Ergonomics) */}
      <article className="bin-card rounded-3xl p-6 sm:p-10 max-w-3xl mx-auto">
        <div className="text-xs font-bold uppercase tracking-widest text-[#D4553A] mb-2">
          {isPt ? article.kickerPt : article.kickerEn}
        </div>
        <h1 className="font-serif font-bold text-3xl sm:text-4xl leading-tight">
          {isPt ? article.titlePt : article.titleEn}
        </h1>
        <p className="mt-3 text-base text-[var(--bin-muted)] italic">
          {isPt ? article.subtitlePt : article.subtitleEn}
        </p>

        <div className="mt-4 pb-5 mb-6 border-b border-[var(--bin-border)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--bin-muted)]">
          <span>
            Por <strong className="text-[var(--bin-text)]">{article.author}</strong> · {article.date}
          </span>
          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F2A93B] font-semibold inline-flex items-center gap-1 hover:underline"
          >
            <span>{article.sourceLabel}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="moka-prose font-serif" style={{ fontSize: `${fontSize}px` }}>
          {(isPt ? article.paragraphsPt : article.paragraphsEn).map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </article>

      {/* GSFF Mini-Reviews Section (Selected AND Non-Selected — Mandatory Explicit Consent Gate) */}
      {!immersiveReader && (
        <section className="space-y-4 pt-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-serif font-bold text-2xl">
                Caderno de Mini-Resenhas · Filmes Inscritos no GSFF (Selecionados e Não Selecionados)
              </h2>
              <p className="text-xs sm:text-sm text-[var(--bin-muted)] mt-1 max-w-3xl">
                Diferencial inédito da Edição nº 1: cada filme inscrito cujo realizador autorizar expressamente ganha ficha com sinopse, pequena resenha editorial e canal opcional de contato.
              </p>
            </div>
            <Link
              href="/gsff"
              className="px-4 py-2 rounded-xl text-xs font-bold bg-[#1F6F5C] text-[#F4EBDD] hover:brightness-110 transition"
            >
              Autorizar meu filme (Opt-In)
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GSFF_MINIREVIEW_BLUEPRINTS.map((item) => (
              <div key={item.id} className="bin-card rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-[var(--bin-muted)]">{item.trackingCode}</span>
                  {item.creatorPublishConsent ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1F6F5C]/25 text-[#F2A93B] font-bold">
                      <ShieldCheck className="w-3.5 h-3.5" /> Opt-In Expresso Confirmado
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D4553A]/20 text-[#D4553A] font-bold">
                      <Lock className="w-3.5 h-3.5" /> {dict.noAuthBlocked}
                    </span>
                  )}
                </div>

                <h3 className="font-serif font-bold text-lg">{item.title}</h3>
                <p className="text-xs text-[var(--bin-muted)]">
                  {item.director} · {item.country}
                </p>

                {item.creatorPublishConsent ? (
                  <>
                    <div className="p-3 rounded-xl bg-[var(--bin-bg)] border border-[var(--bin-border)] text-xs space-y-1.5">
                      <div>
                        <strong className="text-[#F2A93B]">Sinopse autorizada:</strong>{" "}
                        {item.synopsisSamplePt}
                      </div>
                      <div>
                        <strong className="text-[#F2A93B]">Mini-resenha Revista Bin:</strong>{" "}
                        {item.miniReviewSamplePt}
                      </div>
                    </div>
                    {item.contactOptIn && (
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F6F5C]">
                        <Mail className="w-3.5 h-3.5" />
                        <span>Canal opcional de contato com o realizador liberado mediante opt-in</span>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="p-3 rounded-xl bg-[var(--bin-bg)] border border-dashed border-[#D4553A]/50 text-xs text-[var(--bin-muted)]">
                    {item.synopsisSamplePt} {item.miniReviewSamplePt}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
