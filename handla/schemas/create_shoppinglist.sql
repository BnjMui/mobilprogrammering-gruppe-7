create table if not exists shopping_lists (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete cascade,
  group_id uuid references groups(id) on delete set null,
  name text not null,
  created_at timestamptz default timezone('utc', now())
);