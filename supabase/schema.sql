-- Play KE booking engine tables. Run this once in Supabase: SQL Editor > New query > paste > Run.
-- The website reaches these tables only from its server (with the service role key),
-- so Row Level Security is on and no public policies are added.

create table if not exists tournaments (
  id text primary key,
  title text not null,
  game text not null,
  format text,
  starts_at timestamptz not null,
  entry_fee integer not null,
  slots integer not null default 8,
  prize_pool integer not null default 0,
  description text,
  status text not null default 'open',
  created_at timestamptz default now()
);

create table if not exists registrations (
  id text primary key,
  tournament_id text not null references tournaments(id) on delete cascade,
  team_name text not null,
  captain_name text,
  phone text not null,
  email text,
  status text not null default 'pending_payment',
  amount integer not null,
  checkout_request_id text,
  mpesa_receipt text,
  created_at timestamptz default now(),
  paid_at timestamptz
);
create index if not exists registrations_tournament on registrations(tournament_id);
create index if not exists registrations_checkout on registrations(checkout_request_id);

create table if not exists matches (
  id text primary key,
  tournament_id text not null references tournaments(id) on delete cascade,
  round integer not null,
  slot integer not null,
  team_a text,
  team_b text,
  score_a integer,
  score_b integer,
  winner text
);
create index if not exists matches_tournament on matches(tournament_id);

alter table tournaments enable row level security;
alter table registrations enable row level security;
alter table matches enable row level security;

-- Added with the roadmap build: player names, approval, room details, news, contact, message outbox.
alter table registrations add column if not exists player_name text;
alter table registrations add column if not exists game_uid text;
alter table registrations add column if not exists payment_method text;
alter table tournaments add column if not exists prize_breakdown text;
alter table tournaments add column if not exists schedule text;
alter table tournaments add column if not exists room_id text;
alter table tournaments add column if not exists room_password text;

create table if not exists posts (
  id text primary key,
  title text not null,
  category text not null default 'news',
  game text,
  excerpt text,
  body text not null,
  published_at timestamptz default now()
);

create table if not exists messages (
  id text primary key,
  name text,
  email text,
  phone text,
  message text,
  created_at timestamptz default now()
);

-- Confirmation email and SMS waiting to be sent. Nothing sends them yet:
-- connect an SMS or email service to read this table and mark rows sent.
create table if not exists outbox (
  id text primary key,
  registration_id text references registrations(id) on delete cascade,
  channel text not null,
  "to" text,
  body text,
  created_at timestamptz default now(),
  sent boolean default false
);

alter table posts enable row level security;
alter table messages enable row level security;
alter table outbox enable row level security;
