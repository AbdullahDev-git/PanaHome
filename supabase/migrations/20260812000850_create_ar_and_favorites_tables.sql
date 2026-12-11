-- Creates AR capture chain (floors, rooms, spots, photos) and favorites tables, plus properties.total_floors

alter table public.properties add column if not exists total_floors integer;

create table if not exists public.property_floors (
    id uuid primary key default gen_random_uuid(),
    property_id uuid references public.properties (id) on delete cascade,
    floor_number integer not null,
    name text,
    created_at timestamptz default now()
);

create table if not exists public.property_rooms (
    id uuid primary key default gen_random_uuid(),
    floor_id uuid references public.property_floors (id) on delete cascade,
    name text not null,
    type text not null,
    capture_status text,
    quality_tier text,
    spot_count integer default 0,
    created_at timestamptz default now()
);

create table if not exists public.capture_spots (
    id uuid primary key default gen_random_uuid(),
    room_id uuid references public.property_rooms (id) on delete cascade,
    spot_number integer not null,
    coverage_percent numeric default 0,
    status text default 'pending',
    photo_count integer default 0,
    created_at timestamptz default now()
);

create table if not exists public.photos (
    id uuid primary key default gen_random_uuid(),
    spot_id uuid references public.capture_spots (id) on delete cascade,
    storage_path text not null,
    sector integer not null,
    is_blurry boolean,
    blur_score numeric,
    captured_at timestamptz default now()
);

create table if not exists public.favorites (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references public.profiles (id) on delete cascade,
    property_id uuid references public.properties (id) on delete cascade,
    created_at timestamptz default now()
);
