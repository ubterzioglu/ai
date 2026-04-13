# AI Agent Pricing Aggregator (Direct Data Fetch) – Master Plan

## 🎯 Goal
Build a website that **automatically fetches and displays up-to-date pricing** for the most popular AI agents.

The system:
- Pulls pricing directly from official sources
- Normalizes different pricing models (subscription, token, credit, etc.)
- Detects changes automatically
- Marks uncertain data for review
- Displays verified, transparent pricing to users

---

# 🧠 Core Concept

AI pricing is inconsistent:
- Some tools use **monthly subscription**
- Some use **seat-based pricing**
- Some use **token/API pricing**
- Some use **credit/usage systems**

👉 Solution:
Create a **pricing intelligence layer** that standardizes all of them.

---

# 🏗️ Architecture Overview
# AI Agent Pricing Aggregator (Direct Data Fetch) – Master Plan

## 🎯 Goal
Build a website that **automatically fetches and displays up-to-date pricing** for the most popular AI agents.

The system:
- Pulls pricing directly from official sources
- Normalizes different pricing models (subscription, token, credit, etc.)
- Detects changes automatically
- Marks uncertain data for review
- Displays verified, transparent pricing to users

---

# 🧠 Core Concept

AI pricing is inconsistent:
- Some tools use **monthly subscription**
- Some use **seat-based pricing**
- Some use **token/API pricing**
- Some use **credit/usage systems**

👉 Solution:
Create a **pricing intelligence layer** that standardizes all of them.

---

# 🏗️ Architecture Overview
SOURCE (official pages)
↓
FETCH (HTML / headless)
↓
PARSE (custom per provider)
↓
NORMALIZE (common schema)
↓
STORE (Supabase)
↓
DIFF ENGINE (change detection)
↓
PUBLISH (frontend)


---

# 🚀 MVP PROVIDERS (10 Agents)

## Phase 1 (Stable Parsing)
- OpenAI
- Anthropic
- Gemini
- Cursor
- Windsurf
- GitHub Copilot
- Replit
- Devin

## Phase 2 (Fallback / Less Stable)
- Perplexity
- Manus

---

# 🧩 Categories

## 1. Subscription / Seat-based
- Cursor
- Windsurf
- GitHub Copilot
- Replit
- Devin
- Perplexity
- Manus

## 2. API / Token-based
- OpenAI
- Anthropic
- Gemini

## 3. Hybrid
- Replit
- Devin
- Windsurf
- Manus

---

# 🗄️ Database Schema (Supabase)

## providers
```sql
create table providers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  category text not null,
  website_url text,
  pricing_url text,
  docs_url text,
  help_url text,
  logo_url text,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);


create table plans (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid references providers(id) on delete cascade,
  plan_name text not null,
  billing_type text not null,
  currency text default 'USD',

  monthly_price numeric,
  yearly_price numeric,
  seat_price_monthly numeric,

  input_price_per_1m_tokens numeric,
  output_price_per_1m_tokens numeric,
  cached_input_price_per_1m_tokens numeric,

  batch_input_price_per_1m_tokens numeric,
  batch_output_price_per_1m_tokens numeric,

  included_credits numeric,
  overage_price numeric,
  overage_unit text,

  official_source_url text,
  source_kind text,

  last_verified_at timestamptz,
  confidence_score numeric,
  needs_review boolean default false,

  created_at timestamptz default now(),
  updated_at timestamptz default now()
);


create table price_snapshots (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid,
  plan_id uuid,
  fetched_at timestamptz default now(),

  source_url text,
  raw_text text,
  raw_json jsonb,
  parsed_json jsonb,

  parser_version text,
  fetch_method text,
  hash text,

  status text
);



create table price_changes (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid,
  plan_id uuid,
  changed_at timestamptz default now(),

  field_name text,
  old_value text,
  new_value text,
  change_type text
);


🔄 Data Fetch Strategy
Priority Order
pricing_url (official)
docs_url
help_url (fallback)
Rules
Always prefer official pricing page
If parsing fails → fallback
If data is incomplete → mark needs_review = true
Never publish low-confidence automatically
🧠 Parsing Model
Standard Output Format


type ParsedPlan = {
  providerSlug: string;
  planName: string;
  billingType: "subscription" | "seat" | "token" | "credit" | "hybrid";

  monthlyPrice?: number;
  yearlyPrice?: number;
  seatPriceMonthly?: number;

  inputPricePer1MTokens?: number;
  outputPricePer1MTokens?: number;

  includedCredits?: number;

  sourceUrl: string;
  confidenceScore: number;
};


🔍 Confidence System
Condition	Score
Official pricing parsed perfectly	0.95
Docs fallback but consistent	0.80
Partial data	0.55
Failed parse	0.20



🔁 Sync Job Logic
Daily Full Sync
Fetch all providers
Parse and normalize
Compare with last snapshot
Store differences
Hourly Sync (Critical)
OpenAI
Anthropic
Gemini
Cursor
Windsurf
⚙️ Diff Engine

Steps:

Compare new snapshot hash with previous
If different → field-level diff
Store in price_changes
Mark UI with "Change detected"
🧱 Tech Stack
Core
Next.js
Tailwind CSS
Supabase (DB + Auth)
Vercel / Coolify
Data Layer
Playwright (for scraping)
Node fetch (for static pages)
Jobs
Cron (daily + hourly)
Queue (optional: Redis / Supabase)
📦 Project Structure



/apps/web
/lib/pricing
  fetchers/
  parsers/
  normalizers/
  diff/
/jobs
/supabase


🖥️ Frontend Structure
Pages
/
Top agents
Filters
Latest updates
Search
/compare
Side-by-side comparison
/providers/[slug]
Plans
Pricing details
History
Source link
/changes
Recent changes timeline
🛠️ Admin Panel
/admin/providers
Add/edit providers
/admin/snapshots
Raw vs parsed data
/admin/reviews
Low confidence items
/admin/jobs
Sync logs
🧪 Provider Parsing Rules
OpenAI
Extract token pricing (input/output)
Anthropic
Extract MTok pricing + cache pricing
Gemini
Extract input/output + batch pricing
Cursor
Extract plans (Hobby, Pro, Pro+, Ultra)
Windsurf
Extract Pro / Max / Teams
GitHub Copilot
Extract Free / Pro / Pro+
Replit
Extract Starter / Core + credits
Devin
Extract ACU pricing + minimum spend
Perplexity
Extract Pro / Max from help center
Manus
Extract plans + credits
📊 UI Data Fields

Each card must include:

Starting price
Billing model
Official source
Last verified
Confidence score
Change detected
Free tier availability
💰 Monetization Ideas
Premium alerts (price changes)
API access
CSV export
Newsletter
“Best agent for budget” tool
⚠️ Legal Notes
Always show official source link
Show last verified timestamp
Add disclaimer:
"Pricing may change. Data sourced from official public pages."
Respect robots.txt if scraping
🧠 AI Task Breakdown (Agent-Friendly)
Task 1

Create DB schema

Task 2

Seed 10 providers

Task 3

Build fetchers

Task 4

Build parsers

Task 5

Normalize data

Task 6

Build diff engine

Task 7

Admin review system

Task 8

Frontend pages

Task 9

Cron jobs

✅ MVP Success Criteria
10 providers live
8 auto-parsed successfully
price changes tracked
confidence scoring works
admin review working
🔥 Final Advice

Start simple:

No perfect parsing
No over-engineering
Focus on:
reliability
transparency
update visibility

👉 This project becomes valuable not because of price listing
but because of change tracking + trust layer



Supabase credentials:
Repo: https://github.com/ubterzioglu/ai
(Credentials stored in .env.local - not committed to git)

