-- Fuelwise initial schema.
-- Every user-owned table has row level security: a user can only see and change their own rows.
-- Reference tables (foods, exercises) are readable by any signed-in user and editable by nobody from the app.

-- ───────────── Profiles ─────────────
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text,
  sex text check (sex in ('male', 'female', 'other')),
  birth_year int check (birth_year between 1900 and 2100),
  height_cm numeric(5, 1) check (height_cm > 0),
  current_weight_kg numeric(5, 1) check (current_weight_kg > 0),
  goal_weight_kg numeric(5, 1) check (goal_weight_kg > 0),
  goal text check (goal in ('lose', 'maintain', 'gain')),
  activity_level text check (activity_level in ('sedentary', 'light', 'moderate', 'active', 'very_active')),
  -- Daily targets (auto-calculated during onboarding, user can tweak)
  calorie_target int,
  protein_target_g int,
  carbs_target_g int,
  fat_target_g int,
  fiber_target_g int,
  water_target_ml int default 2500,
  -- Diet rules
  diet_type text check (diet_type in ('veg', 'non_veg', 'eggetarian', 'vegan', 'mixed')),
  veg_days smallint[] default '{}', -- 0 = Sunday … 6 = Saturday; days the user eats veg only
  eggs_on_veg_days boolean default false,
  preferred_foods text[] default '{}',
  disliked_foods text[] default '{}',
  reminders jsonb default '{}'::jsonb,
  onboarded boolean not null default false,
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Create a profile row automatically when someone signs up.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, name)
  values (new.id, new.raw_user_meta_data ->> 'name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Keep updated_at current.
create function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();

-- ───────────── Reference data ─────────────
create table public.foods (
  id bigint generated always as identity primary key,
  name text not null unique,
  aliases text[] default '{}', -- e.g. {'roti','phulka'} for chapati
  serving_desc text not null, -- e.g. '1 medium (40 g)'
  serving_g numeric(6, 1) not null,
  calories numeric(6, 1) not null,
  protein_g numeric(5, 1) not null,
  carbs_g numeric(5, 1) not null,
  fat_g numeric(5, 1) not null,
  fiber_g numeric(5, 1) not null default 0,
  is_veg boolean not null default true,
  contains_egg boolean not null default false
);

create table public.exercises (
  id bigint generated always as identity primary key,
  name text not null unique,
  muscle_group text,
  equipment text,
  image_url text
);

-- ───────────── Meals ─────────────
create table public.meals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  eaten_on date not null default current_date,
  meal_type text not null check (meal_type in ('breakfast', 'lunch', 'snack', 'dinner')),
  title text,
  raw_text text, -- what the user typed, kept for re-parsing
  is_favorite boolean not null default false,
  created_at timestamptz not null default now()
);
create index meals_user_day on public.meals (user_id, eaten_on);

create table public.meal_items (
  id uuid primary key default gen_random_uuid(),
  meal_id uuid not null references public.meals (id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  food_id bigint references public.foods (id),
  name text not null,
  quantity numeric(6, 2) not null default 1,
  unit text not null default 'serving',
  calories numeric(6, 1) not null default 0,
  protein_g numeric(5, 1) not null default 0,
  carbs_g numeric(5, 1) not null default 0,
  fat_g numeric(5, 1) not null default 0,
  fiber_g numeric(5, 1) not null default 0
);
create index meal_items_meal on public.meal_items (meal_id);

-- Saved meal templates ("Saved meals"); items stored inline as JSON.
create table public.meal_templates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null,
  meal_type text check (meal_type in ('breakfast', 'lunch', 'snack', 'dinner')),
  items jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- ───────────── Body & activity logs ─────────────
create table public.weight_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  logged_on date not null default current_date,
  weight_kg numeric(5, 1) not null check (weight_kg > 0),
  unique (user_id, logged_on)
);

create table public.water_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  logged_on date not null default current_date,
  amount_ml int not null check (amount_ml > 0),
  created_at timestamptz not null default now()
);
create index water_logs_user_day on public.water_logs (user_id, logged_on);

create table public.workouts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  performed_on date not null default current_date,
  exercise_id bigint references public.exercises (id),
  exercise_name text not null,
  sets jsonb not null default '[]'::jsonb, -- [{ "reps": 10, "weight_kg": 20 }, …]
  notes text,
  created_at timestamptz not null default now()
);
create index workouts_user_day on public.workouts (user_id, performed_on);

-- ───────────── Daily totals view ─────────────
create view public.daily_totals
with (security_invoker = true) as
select
  m.user_id,
  m.eaten_on as day,
  sum(i.calories) as calories,
  sum(i.protein_g) as protein_g,
  sum(i.carbs_g) as carbs_g,
  sum(i.fat_g) as fat_g,
  sum(i.fiber_g) as fiber_g
from public.meals m
join public.meal_items i on i.meal_id = m.id
group by m.user_id, m.eaten_on;

-- ───────────── Row level security ─────────────
alter table public.profiles enable row level security;
alter table public.foods enable row level security;
alter table public.exercises enable row level security;
alter table public.meals enable row level security;
alter table public.meal_items enable row level security;
alter table public.meal_templates enable row level security;
alter table public.weight_logs enable row level security;
alter table public.water_logs enable row level security;
alter table public.workouts enable row level security;

create policy "own profile: read" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);
create policy "own profile: update" on public.profiles
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy "foods: read" on public.foods for select to authenticated using (true);
create policy "exercises: read" on public.exercises for select to authenticated using (true);

-- Same "own rows only" policy for every user log table.
do $$
declare t text;
begin
  foreach t in array array['meals', 'meal_items', 'meal_templates', 'weight_logs', 'water_logs', 'workouts']
  loop
    execute format(
      'create policy "own rows" on public.%I for all to authenticated
         using ((select auth.uid()) = user_id)
         with check ((select auth.uid()) = user_id)', t);
  end loop;
end $$;
