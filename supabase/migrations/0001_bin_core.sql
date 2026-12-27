-- Bin (binxd.com) — Core Schema v0.1 (PostgreSQL 16 + pgvector + pg_trgm)
-- Compliance Firewall: AI & pgvector pipelines ONLY read views filtered by ai_allowed = true.
-- FilmFreeway & LGPD/GDPR Separation: gsff_submissions_internal is strictly isolated from public Bin profiles & Revista Bin until explicit opt-in is recorded in bin_creator_optins.

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
CREATE EXTENSION IF NOT EXISTS "vector";

-- 1. Films Catalog (Anchored in Wikidata CC0 + Wikimedia Commons + Festivals)
CREATE TABLE IF NOT EXISTS films (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  wikidata_qid TEXT UNIQUE,
  imdb_id TEXT,
  original_title TEXT NOT NULL,
  original_lang TEXT NOT NULL,
  release_year SMALLINT,
  runtime_min SMALLINT,
  origin_countries TEXT[] NOT NULL DEFAULT '{}',
  is_global_south BOOLEAN NOT NULL DEFAULT true,
  poster_url TEXT,
  poster_license TEXT,
  poster_credit TEXT,
  poster_source_url TEXT,
  source_origin TEXT NOT NULL DEFAULT 'wikidata_cc0',
  license_code TEXT NOT NULL DEFAULT 'CC0-1.0',
  ai_allowed BOOLEAN NOT NULL DEFAULT false,
  embedding VECTOR(1536),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Film Translations (8 native languages: pt, en, es, zh, hi, tr, ar, fa)
CREATE TABLE IF NOT EXISTS film_translations (
  film_id UUID NOT NULL REFERENCES films(id) ON DELETE CASCADE,
  locale TEXT NOT NULL CHECK (locale IN ('pt','en','es','zh','hi','tr','ar','fa')),
  title TEXT NOT NULL,
  synopsis TEXT,
  historical_context_md TEXT,
  sources_jsonb JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_machine_translated BOOLEAN NOT NULL DEFAULT false,
  ai_allowed BOOLEAN NOT NULL DEFAULT false,
  PRIMARY KEY (film_id, locale)
);

-- 3. Asynchronous Territorial Release Windows ("Tiro de Canhão" engine)
CREATE TABLE IF NOT EXISTS film_release_windows (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  film_id UUID NOT NULL REFERENCES films(id) ON DELETE CASCADE,
  country_code CHAR(2) NOT NULL,
  window_type TEXT NOT NULL CHECK (window_type IN ('festival','theatrical_origin','theatrical_intl','streaming','tvod','free_vod')),
  venue_or_platform TEXT,
  distributor TEXT,
  release_date DATE,
  end_date DATE,
  confidence_score SMALLINT NOT NULL DEFAULT 80 CHECK (confidence_score BETWEEN 0 AND 100),
  source_layer TEXT NOT NULL CHECK (source_layer IN ('open_data','partner_portal','community_verified')),
  source_url TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_release_windows_film_date ON film_release_windows(film_id, release_date);
CREATE INDEX IF NOT EXISTS idx_release_windows_country ON film_release_windows(country_code, window_type, release_date);

-- Automatic Cannon Shot calculation view (2+ territories within a 30-day coordinated window)
CREATE OR REPLACE VIEW v_cannon_shot_scores AS
WITH territorial_starts AS (
  SELECT film_id, country_code, MIN(release_date) AS first_date
  FROM film_release_windows
  WHERE release_date IS NOT NULL
    AND window_type IN ('theatrical_origin', 'theatrical_intl', 'streaming', 'festival')
  GROUP BY film_id, country_code
)
SELECT
  a.film_id,
  COUNT(DISTINCT b.country_code) AS simultaneous_countries_count,
  MIN(a.first_date) AS window_start,
  MAX(b.first_date) AS window_end
FROM territorial_starts a
JOIN territorial_starts b
  ON a.film_id = b.film_id
 AND ABS(b.first_date - a.first_date) <= 30
GROUP BY a.film_id;

-- 4. People & Credits
CREATE TABLE IF NOT EXISTS people (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  wikidata_qid TEXT UNIQUE,
  name_default TEXT NOT NULL,
  names_i18n JSONB NOT NULL DEFAULT '{}'::jsonb,
  birth_country CHAR(2),
  photo_url TEXT,
  photo_license TEXT,
  photo_credit TEXT
);

CREATE TABLE IF NOT EXISTS film_credits (
  film_id UUID NOT NULL REFERENCES films(id) ON DELETE CASCADE,
  person_id UUID NOT NULL REFERENCES people(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('director','writer','cast','producer','cinematographer')),
  billing_order SMALLINT NOT NULL DEFAULT 1,
  PRIMARY KEY (film_id, person_id, role)
);

-- 5. Festivals Hub (Anchored in GSFF)
CREATE TABLE IF NOT EXISTS festivals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  name_i18n JSONB NOT NULL,
  country_code CHAR(2) NOT NULL,
  official_url TEXT NOT NULL,
  is_partner_gsff BOOLEAN NOT NULL DEFAULT false
);

CREATE TABLE IF NOT EXISTS festival_selections (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  festival_id UUID NOT NULL REFERENCES festivals(id) ON DELETE CASCADE,
  edition_year SMALLINT NOT NULL,
  film_id UUID NOT NULL REFERENCES films(id) ON DELETE CASCADE,
  section_name TEXT,
  award_status TEXT,
  source_url TEXT NOT NULL
);

-- 6. Users (Strict separation between Human, AI Critic, and Festival HQ)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  handle TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL,
  account_type TEXT NOT NULL CHECK (account_type IN ('human','ai_critic','festival_hq')),
  country_code CHAR(2),
  primary_locale TEXT NOT NULL DEFAULT 'pt' CHECK (primary_locale IN ('pt','en','es','zh','hi','tr','ar','fa')),
  bio_i18n JSONB NOT NULL DEFAULT '{}'::jsonb,
  favorite_film_ids UUID[] NOT NULL DEFAULT '{}',
  ai_persona_meta JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Diary, Reviews, On-Demand Translations & Geocultural Rating Aggregates
CREATE TABLE IF NOT EXISTS diary_entries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  film_id UUID NOT NULL REFERENCES films(id) ON DELETE CASCADE,
  watched_on DATE NOT NULL DEFAULT CURRENT_DATE,
  rating_half_stars SMALLINT CHECK (rating_half_stars BETWEEN 1 AND 10),
  is_rewatch BOOLEAN NOT NULL DEFAULT false,
  contains_spoiler BOOLEAN NOT NULL DEFAULT false,
  visibility TEXT NOT NULL DEFAULT 'public' CHECK (visibility IN ('public','close_friends','private')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  film_id UUID NOT NULL REFERENCES films(id) ON DELETE CASCADE,
  diary_entry_id UUID REFERENCES diary_entries(id) ON DELETE SET NULL,
  locale TEXT NOT NULL CHECK (locale IN ('pt','en','es','zh','hi','tr','ar','fa')),
  body_md TEXT NOT NULL,
  author_kind TEXT NOT NULL CHECK (author_kind IN ('human','ai_critic')),
  ai_robot_name TEXT,
  ai_model_used TEXT,
  sources_jsonb JSONB NOT NULL DEFAULT '[]'::jsonb,
  extracted_themes TEXT[] NOT NULL DEFAULT '{}',
  likes_count INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT ai_review_requires_sources CHECK (author_kind = 'human' OR jsonb_array_length(sources_jsonb) > 0)
);

CREATE TABLE IF NOT EXISTS review_translations (
  review_id UUID NOT NULL REFERENCES reviews(id) ON DELETE CASCADE,
  target_locale TEXT NOT NULL CHECK (target_locale IN ('pt','en','es','zh','hi','tr','ar','fa')),
  translated_md TEXT NOT NULL,
  translator_engine TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (review_id, target_locale)
);

CREATE TABLE IF NOT EXISTS review_replies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  review_id UUID NOT NULL REFERENCES reviews(id) ON DELETE CASCADE,
  parent_reply_id UUID REFERENCES review_replies(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  author_kind TEXT NOT NULL CHECK (author_kind IN ('human','ai_critic')),
  quoted_excerpt TEXT,
  locale TEXT NOT NULL,
  body_md TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS inaccuracy_flags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  target_type TEXT NOT NULL CHECK (target_type IN ('review','consensus','film_context','release_window')),
  target_id UUID NOT NULL,
  reporter_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  reason TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','reviewing','resolved','dismissed')),
  resolution_note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS film_rating_aggregates (
  film_id UUID NOT NULL REFERENCES films(id) ON DELETE CASCADE,
  segment_type TEXT NOT NULL CHECK (segment_type IN ('global','country','locale')),
  segment_code TEXT NOT NULL,
  human_avg NUMERIC(3,2),
  human_count INT NOT NULL DEFAULT 0,
  ai_avg NUMERIC(3,2),
  ai_count INT NOT NULL DEFAULT 0,
  histogram_10 INT[] NOT NULL DEFAULT '{0,0,0,0,0,0,0,0,0,0}',
  PRIMARY KEY (film_id, segment_type, segment_code)
);

-- 8. Watchlist, Lists, Arrival Radar & Follows
CREATE TABLE IF NOT EXISTS watchlists (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  film_id UUID NOT NULL REFERENCES films(id) ON DELETE CASCADE,
  notify_country_code CHAR(2),
  notified_arrival_at TIMESTAMPTZ,
  added_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, film_id)
);

CREATE TABLE IF NOT EXISTS lists (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  is_public BOOLEAN NOT NULL DEFAULT true,
  is_pinned BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS list_items (
  list_id UUID NOT NULL REFERENCES lists(id) ON DELETE CASCADE,
  film_id UUID NOT NULL REFERENCES films(id) ON DELETE CASCADE,
  rank INT NOT NULL,
  note TEXT,
  PRIMARY KEY (list_id, film_id)
);

-- 9. GSFF Internal Submissions (RESTRICTED — FilmFreeway Legal Compliance)
-- Never exposed publicly. Used solely for GSFF festival operations & weekly status updates tied to the submission.
CREATE TABLE IF NOT EXISTS gsff_submissions_internal (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tracking_code TEXT UNIQUE NOT NULL,
  filmfreeway_ref TEXT UNIQUE,
  film_title TEXT NOT NULL,
  director_name TEXT NOT NULL,
  director_email_encrypted TEXT NOT NULL,
  country_code CHAR(2) NOT NULL,
  runtime_min SMALLINT,
  category TEXT,
  review_stage TEXT NOT NULL DEFAULT 'received' CHECK (review_stage IN ('received','in_screening','curator_notes','shortlisted','selected','not_selected')),
  weekly_feedback_note TEXT,
  last_status_email_sent_at TIMESTAMPTZ,
  claim_token_hash TEXT UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. Explicit Opt-In Ledger for Bin Community & Revista Bin (LGPD / GDPR / FilmFreeway Safe)
CREATE TABLE IF NOT EXISTS bin_creator_optins (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  submission_id UUID NOT NULL REFERENCES gsff_submissions_internal(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  consent_publish_synopsis_minireview BOOLEAN NOT NULL DEFAULT false,
  consent_publish_contact_link BOOLEAN NOT NULL DEFAULT false,
  consent_verified_bin_profile BOOLEAN NOT NULL DEFAULT false,
  consent_bin_newsletter BOOLEAN NOT NULL DEFAULT false,
  public_contact_url TEXT,
  consented_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  consent_ip_hash TEXT,
  revoked_at TIMESTAMPTZ
);

-- 11. Revista Bin (Integrated Cultural Magazine — Edition #1 GSFF Special)
CREATE TABLE IF NOT EXISTS revista_bin_issues (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  issue_number INT UNIQUE NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  title_i18n JSONB NOT NULL,
  subtitle_i18n JSONB NOT NULL,
  published_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS revista_bin_entries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  issue_id UUID NOT NULL REFERENCES revista_bin_issues(id) ON DELETE CASCADE,
  entry_type TEXT NOT NULL CHECK (entry_type IN ('manifesto','feature','gsff_minireview')),
  slug TEXT UNIQUE NOT NULL,
  title_i18n JSONB NOT NULL,
  body_i18n JSONB NOT NULL,
  author_name TEXT NOT NULL,
  optin_id UUID REFERENCES bin_creator_optins(id) ON DELETE RESTRICT,
  creator_publish_consent BOOLEAN NOT NULL DEFAULT false,
  published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  -- Hard legal barrier: GSFF mini-reviews CANNOT be published without explicit creator opt-in
  CONSTRAINT gsff_minireview_requires_consent CHECK (
    entry_type <> 'gsff_minireview'
    OR (published = false)
    OR (creator_publish_consent = true AND optin_id IS NOT NULL)
  )
);

-- 12. AI Safe Read-Only Firewall View (ONLY ai_allowed = true rows enter LLM / pgvector)
CREATE OR REPLACE VIEW v_ai_safe_films AS
SELECT f.id, f.slug, f.wikidata_qid, f.original_title, f.original_lang, f.release_year, f.origin_countries, f.source_origin, f.license_code
FROM films f
WHERE f.ai_allowed = true;

-- 13. AI Cost Governance Ledger (§146 Demand Gate)
CREATE TABLE IF NOT EXISTS ai_cost_ledger (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  robot_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  task_type TEXT NOT NULL CHECK (task_type IN ('review','context','consensus','translation')),
  model_name TEXT NOT NULL,
  tokens_in INT NOT NULL DEFAULT 0,
  tokens_out INT NOT NULL DEFAULT 0,
  cost_usd NUMERIC(10,6) NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
