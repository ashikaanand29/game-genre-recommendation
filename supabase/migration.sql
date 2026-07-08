-- Run this in your Supabase project's SQL editor to create the table
-- that stores every quiz submission (for future retraining of the model).

create table if not exists quiz_responses (
  id uuid primary key default gen_random_uuid(),
  fast_paced smallint not null,
  story smallint not null,
  team_play smallint not null,
  competition smallint not null,
  strategy smallint not null,
  genre text not null,
  created_at timestamptz not null default now()
);

-- Allow anonymous inserts (this is a public quiz, no auth required),
-- but do NOT allow anonymous reads of other people's data.
alter table quiz_responses enable row level security;

create policy "Anyone can submit a quiz response"
  on quiz_responses for insert
  to anon
  with check (true);
