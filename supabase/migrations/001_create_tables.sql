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

create index idx_providers_slug on providers(slug);
create index idx_plans_provider_id on plans(provider_id);
create index idx_snapshots_provider_id on price_snapshots(provider_id);
create index idx_snapshots_plan_id on price_snapshots(plan_id);
create index idx_changes_provider_id on price_changes(provider_id);
create index idx_changes_plan_id on price_changes(plan_id);
create index idx_changes_changed_at on price_changes(changed_at);

alter table providers enable row level security;
alter table plans enable row level security;
alter table price_snapshots enable row level security;
alter table price_changes enable row level security;

create policy "Public read providers" on providers for select using (true);
create policy "Public read plans" on plans for select using (true);
create policy "Public read snapshots" on price_snapshots for select using (true);
create policy "Public read changes" on price_changes for select using (true);

create policy "Authenticated full access providers" on providers for all using (auth.role() = 'authenticated');
create policy "Authenticated full access plans" on plans for all using (auth.role() = 'authenticated');
create policy "Authenticated full access snapshots" on price_snapshots for all using (auth.role() = 'authenticated');
create policy "Authenticated full access changes" on price_changes for all using (auth.role() = 'authenticated');

create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger providers_updated_at before update on providers for each row execute function update_updated_at();
create trigger plans_updated_at before update on plans for each row execute function update_updated_at();
