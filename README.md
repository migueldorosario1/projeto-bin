# Bin (`binxd.com`) — Cinema do Sul Global (Site Experimental v0.1)

Plataforma social, crítica, revista editorial e motor de descoberta de cinema voltado ao **Sul Global**, com suporte nativo a **8 idiomas (incluindo RTL completo em árabe e farsi)**, acabamento tátil/editorial inspirado no **Moka Reader**, vitrine nº 1 **«Tiro de Canhão»**, esteira transparente do **Global South Film Festival (GSFF)** e **Revista Bin (Edição nº 1)** integrada.

## Pilares implementados nesta v0.1 experimental
1. **Motor «Tiro de Canhão» (`src/lib/cannonShot.ts`):** impulsiona automaticamente ao topo de *Mais Falados* filmes do Sul Global com estreias simultâneas ou em janela coordenada de até 30 dias em 2+ territórios (casos auditados: *Elefantes na Névoa* e *King*).
2. **8 idiomas com RTL nativo (`src/lib/i18n.ts`):** `pt`, `en`, `es`, `zh`, `hi`, `tr`, `ar` (`dir="rtl"`) e `fa` (`dir="rtl"`), com CSS Logical Properties e alternância de 3 temas de leitura estilo Moka Reader (`Sala Escura #1B1410`, `Sépia #F5ECD7` e `Alto Contraste #000000`).
3. **Experiência PWA mobile-first:** registro em até 3 toques com *Optimistic UI*, **Termômetro Geocultural** (média humana por país isolada da crítica editorial IA), janelas assíncronas por território, **Radar de Chegada**, tradução sob demanda + «Ver original» e botão «Sinalizar imprecisão».
4. **Esteira GSFF 685 (`/gsff`):** consulta de status semanal (100% dos diretores respondidos, selecionados ou não) e fluxo **«Claim your film / director profile»** com **4 checkboxes granulares de opt-in expresso** (nenhum pré-marcado), em conformidade estrita com os Termos do FilmFreeway (13/08/2026) e LGPD/GDPR.
5. **Revista Bin integrada (`/revista` — Edição nº 1 Especial GSFF):** Modo Leitura Imersivo (controle `A- / A+`, foco sem barras, 3 temas), Manifesto fundador de Priscila Miranda do Rosário, especial GSFF e caderno de mini-resenhas com trava jurídica obrigatória (`creator_publish_consent = true`).
6. **Soberania de Catálogo e Schema Supabase (`supabase/migrations/0001_bin_core.sql`):** ancorado em **Wikidata CC0** + **Wikimedia Commons** + festivais, com firewall `v_ai_safe_films` (`WHERE ai_allowed = true`) e zero dependência do TMDB na camada de IA.

## Deploy na Vercel + Supabase
1. Configure as variáveis de `.env.example` no projeto Vercel (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`).
2. Aplique `supabase/migrations/0001_bin_core.sql` no projeto Supabase (PostgreSQL 16 + `pgvector`).
3. Execute `npm run build` / deploy automático via GitHub (`migueldorosario1/projeto-bin`).
