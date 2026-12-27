"use client";

import React, { useState } from "react";
import { CheckCircle2, Lock, Mail, Search, ShieldAlert, ShieldCheck, Sparkles } from "lucide-react";
import { useBinApp } from "@/components/BinAppContext";

const DEMO_STATUS_DB: Record<
  string,
  { title: string; stage: string; lastUpdate: string; nextUpdate: string; note: string }
> = {
  "GSFF-DEMO-001": {
    title: "Exemplo Demonstrativo · Obra em Curadoria",
    stage: "Em avaliação pela curadoria (Semana 4)",
    lastUpdate: "27/12/2026",
    nextUpdate: "03/01/2027",
    note: "Sua obra está em visualização pela banca do GSFF. Todos os realizadores recebem atualização semanal obrigatória — selecionados ou não."
  },
  "GSFF-DEMO-002": {
    title: "Exemplo Demonstrativo · Feedback Transparente",
    stage: "Ciclo concluído — Resposta enviada ao diretor",
    lastUpdate: "27/12/2026",
    nextUpdate: "Disponível para Revista Bin mediante opt-in expresso",
    note: "Mesmo obras não selecionadas para a mostra competitiva recebem retorno respeitoso e o convite voluntário (opt-in) para figurar na Edição nº 1 da Revista Bin."
  }
};

export default function GsffPortalPage() {
  const { dict, showToast } = useBinApp();

  const [code, setCode] = useState("GSFF-DEMO-001");
  const [lookupResult, setLookupResult] = useState(DEMO_STATUS_DB["GSFF-DEMO-001"]);

  // Explicit Opt-In Checkboxes (NONE pre-checked — LGPD / GDPR / FilmFreeway safe)
  const [filmTitle, setFilmTitle] = useState("");
  const [directorName, setDirectorName] = useState("");
  const [contactUrl, setContactUrl] = useState("");
  const [c1Synopsis, setC1Synopsis] = useState(false);
  const [c2Contact, setC2Contact] = useState(false);
  const [c3Profile, setC3Profile] = useState(false);
  const [c4Newsletter, setC4Newsletter] = useState(false);
  const [receipt, setReceipt] = useState<string | null>(null);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const key = code.trim().toUpperCase();
    setLookupResult(
      DEMO_STATUS_DB[key] ?? {
        title: `Código ${key} (Ambiente Experimental v0.1)`,
        stage: "Aguardando importação da planilha oficial do GSFF (uso interno)",
        lastUpdate: "27/12/2026",
        nextUpdate: "Ciclo semanal pós-ativação do Supabase",
        note: "Por conformidade estrita com os Termos do FilmFreeway (13/08/2026), nenhum dado real das 685 inscrições é exposto neste ambiente experimental público."
      }
    );
  };

  const handleOptInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!c1Synopsis && !c2Contact && !c3Profile && !c4Newsletter) {
      showToast("Selecione ao menos uma autorização expressa para registrar o opt-in.");
      return;
    }
    const ts = new Date().toISOString();
    setReceipt(
      `OPT-IN REGISTRADO (MODELO v0.1) · ${ts} · Escopo: [${c1Synopsis ? "Revista Bin" : ""}${
        c2Contact ? " + Contato" : ""
      }${c3Profile ? " + Perfil Verificado" : ""}${c4Newsletter ? " + Newsletter" : ""}]`
    );
    showToast("Consentimento expresso registrado (revogável a qualquer momento).");
  };

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="rounded-3xl p-6 sm:p-8 border border-[#1F6F5C]/50 bg-gradient-to-br from-[#1F3A32]/70 via-[#2A1F19] to-[#1B1410] text-[#F4EBDD]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#1F6F5C] text-[#F4EBDD] mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Global South Film Festival · Nashik (Abr/2027) & Brasil</span>
        </div>
        <h1 className="font-serif font-bold text-3xl sm:text-4xl">{dict.gsffHeroTitle}</h1>
        <p className="mt-3 text-sm sm:text-base text-[#F4EBDD]/85 max-w-3xl leading-relaxed">
          {dict.gsffHeroSub}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          <div className="p-4 rounded-2xl bg-black/30 border border-[#F4EBDD]/15">
            <div className="text-2xl font-serif font-bold text-[#F2A93B]">685</div>
            <div className="text-xs text-[#F4EBDD]/80 mt-1">
              Inscrições já recebidas via FilmFreeway (base inicial gerida internamente pelo GSFF).
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-black/30 border border-[#F4EBDD]/15">
            <div className="text-2xl font-serif font-bold text-[#F2A93B]">100%</div>
            <div className="text-xs text-[#F4EBDD]/80 mt-1">
              Dos diretores respondidos toda semana — selecionados ou não. Zero cineasta no vácuo.
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-black/30 border border-[#F4EBDD]/15">
            <div className="text-2xl font-serif font-bold text-[#1F6F5C]">Opt-In 100%</div>
            <div className="text-xs text-[#F4EBDD]/80 mt-1">
              Separação total entre tabela interna do GSFF e perfis/Revista Bin (FilmFreeway ToS + LGPD/GDPR).
            </div>
          </div>
        </div>
      </section>

      {/* Legal Compliance Banner */}
      <section className="rounded-2xl p-4 border border-[#F2A93B]/40 bg-[#F2A93B]/10 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-[#F2A93B] shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm leading-relaxed">
          <strong className="text-[#F2A93B]">Blindagem Jurídica FilmFreeway & LGPD/GDPR:</strong>{" "}
          {dict.gsffConsentWarning} A atualização semanal de status é comunicação transacional direta do próprio GSFF; a entrada na comunidade Bin e na Revista Bin ocorre exclusivamente mediante consentimento voluntário abaixo.
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Status Tracker */}
        <section className="bin-card rounded-3xl p-6 space-y-4">
          <h2 className="font-serif font-bold text-xl flex items-center gap-2">
            <Mail className="w-5 h-5 text-[#F2A93B]" />
            <span>Consulta de Status Semanal (Protótipo)</span>
          </h2>
          <p className="text-xs text-[var(--bin-muted)]">
            Teste com os códigos demonstrativos <code>GSFF-DEMO-001</code> ou <code>GSFF-DEMO-002</code>.
          </p>

          <form onSubmit={handleLookup} className="flex gap-2">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Ex: GSFF-DEMO-001"
              className="flex-1 rounded-xl px-3.5 py-2.5 text-sm bg-[var(--bin-bg)] border border-[var(--bin-border)] focus:outline-none focus:border-[#F2A93B]"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl text-sm font-bold bg-[#F2A93B] text-[#1B1410] flex items-center gap-1.5"
            >
              <Search className="w-4 h-4" /> Consultar
            </button>
          </form>

          <div className="p-4 rounded-2xl bg-[var(--bin-bg)] border border-[var(--bin-border)] space-y-2 text-sm">
            <div className="font-serif font-bold text-base">{lookupResult.title}</div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg bg-[#1F6F5C]/25 text-[#F2A93B]">
              <CheckCircle2 className="w-3.5 h-3.5" /> {lookupResult.stage}
            </div>
            <p className="text-xs text-[var(--bin-muted)] leading-relaxed">{lookupResult.note}</p>
            <div className="text-[11px] text-[var(--bin-muted)] pt-2 border-t border-[var(--bin-border)] flex justify-between">
              <span>Última atualização: {lookupResult.lastUpdate}</span>
              <span>Próximo ciclo: {lookupResult.nextUpdate}</span>
            </div>
          </div>
        </section>

        {/* Claim Your Film — Granular Explicit Opt-In */}
        <section className="bin-card rounded-3xl p-6 space-y-4">
          <h2 className="font-serif font-bold text-xl flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#1F6F5C]" />
            <span>{dict.gsffClaimTitle}</span>
          </h2>
          <p className="text-xs text-[var(--bin-muted)]">
            Nenhum item vem pré-marcado. Cada consentimento é gravado separadamente em{" "}
            <code>bin_creator_optins</code> com carimbo de data/hora e opção de revogação em 1 clique.
          </p>

          <form onSubmit={handleOptInSubmit} className="space-y-3 text-sm">
            <input
              type="text"
              required
              value={filmTitle}
              onChange={(e) => setFilmTitle(e.target.value)}
              placeholder="Título do filme inscrito no GSFF"
              className="w-full rounded-xl px-3.5 py-2.5 bg-[var(--bin-bg)] border border-[var(--bin-border)]"
            />
            <input
              type="text"
              required
              value={directorName}
              onChange={(e) => setDirectorName(e.target.value)}
              placeholder="Nome do(a) diretor(a) ou produtor(a) responsável"
              className="w-full rounded-xl px-3.5 py-2.5 bg-[var(--bin-bg)] border border-[var(--bin-border)]"
            />
            <input
              type="url"
              value={contactUrl}
              onChange={(e) => setContactUrl(e.target.value)}
              placeholder="Link opcional de contato / site / distribuidora (somente se autorizado abaixo)"
              className="w-full rounded-xl px-3.5 py-2.5 bg-[var(--bin-bg)] border border-[var(--bin-border)]"
            />

            <div className="space-y-2.5 pt-2 text-xs">
              <label className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[var(--bin-bg)] border border-[var(--bin-border)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={c1Synopsis}
                  onChange={(e) => setC1Synopsis(e.target.checked)}
                  className="mt-0.5 accent-[#F2A93B]"
                />
                <span>
                  <strong>Autorização expressa (Revista Bin — Edição nº 1):</strong> autorizo publicar a ficha do meu filme com sinopse e pequena resenha editorial no Bin (binxd.com), independentemente de seleção na mostra competitiva.
                </span>
              </label>

              <label className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[var(--bin-bg)] border border-[var(--bin-border)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={c2Contact}
                  onChange={(e) => setC2Contact(e.target.checked)}
                  className="mt-0.5 accent-[#F2A93B]"
                />
                <span>
                  <strong>Canal de contato público opcional:</strong> autorizo exibir o link/canal informado acima para espectadores, críticos ou distribuidoras solicitarem acesso ou informações sobre o filme.
                </span>
              </label>

              <label className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[var(--bin-bg)] border border-[var(--bin-border)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={c3Profile}
                  onChange={(e) => setC3Profile(e.target.checked)}
                  className="mt-0.5 accent-[#F2A93B]"
                />
                <span>
                  <strong>Perfil verificado no Bin:</strong> desejo reivindicar meu perfil oficial de realizador(a) na comunidade fundadora do Bin.
                </span>
              </label>

              <label className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[var(--bin-bg)] border border-[var(--bin-border)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={c4Newsletter}
                  onChange={(e) => setC4Newsletter(e.target.checked)}
                  className="mt-0.5 accent-[#F2A93B]"
                />
                <span>
                  <strong>Newsletter Bin & Sul Global:</strong> autorizo receber boletins editoriais, chamadas de festivais e relatórios de demanda do Bin (revogável a qualquer momento).
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl font-bold bg-[#1F6F5C] text-[#F4EBDD] hover:brightness-110 transition flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" /> Registrar Opt-In Expresso (Demonstração v0.1)
            </button>

            {receipt && (
              <div className="p-3 rounded-xl bg-[#1F6F5C]/20 border border-[#1F6F5C] text-xs font-mono">
                {receipt}
              </div>
            )}
          </form>
        </section>
      </div>
    </div>
  );
}
