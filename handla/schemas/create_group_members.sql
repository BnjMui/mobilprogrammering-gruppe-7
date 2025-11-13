create table if not exists group_members (
  id uuid primary key default gen_random_uuid(),
  group_id uuid references groups(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  created_at timestamptz default timezone('utc', now()),
  unique (group_id, user_id)
);