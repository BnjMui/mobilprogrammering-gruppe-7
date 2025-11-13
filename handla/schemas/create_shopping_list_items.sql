create table if not exists shopping_list_items (
  id uuid primary key default gen_random_uuid(),
  shopping_list_id uuid references shopping_lists(id) on delete cascade,
  name text not null,
  quantity numeric default 1,
  price numeric,
  on_list boolean default true,
  created_at timestamptz default timezone('utc', now())
);