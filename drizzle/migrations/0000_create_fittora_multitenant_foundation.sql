create type public.app_role as enum ('super_admin', 'store_owner', 'store_staff');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  avatar_url text,
  preferences jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique(user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create index user_roles_user_id_idx on public.user_roles(user_id);

create table public.stores (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  location text not null default '',
  logo_url text,
  status text not null default 'active' check (status in ('active','suspended')),
  settings jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.stores to anon;
grant select, insert, update, delete on public.stores to authenticated;
grant all on public.stores to service_role;
alter table public.stores enable row level security;

create table public.store_members (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  user_id uuid not null,
  member_role text not null default 'staff' check (member_role in ('owner','staff')),
  created_at timestamptz not null default now(),
  unique(store_id, user_id)
);
grant select, insert, update, delete on public.store_members to authenticated;
grant all on public.store_members to service_role;
alter table public.store_members enable row level security;
create index store_members_user_store_idx on public.store_members(user_id, store_id);
create index store_members_store_id_idx on public.store_members(store_id);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  name text not null,
  description text not null default '',
  image_url text,
  enabled boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
grant select on public.categories to anon;
grant select, insert, update, delete on public.categories to authenticated;
grant all on public.categories to service_role;
alter table public.categories enable row level security;
create index categories_store_id_idx on public.categories(store_id);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  category_id uuid references public.categories(id) on delete set null,
  name text not null,
  description text not null default '',
  price_cents integer not null default 0 check (price_cents >= 0),
  sku text not null,
  garment_type text not null default '',
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  enabled boolean not null default true,
  featured boolean not null default false,
  ai_status text not null default 'pending' check (ai_status in ('pending','processing','ready','failed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(store_id, sku)
);
grant select on public.products to anon;
grant select, insert, update, delete on public.products to authenticated;
grant all on public.products to service_role;
alter table public.products enable row level security;
create index products_store_id_idx on public.products(store_id);
create index products_category_id_idx on public.products(category_id);
create index products_store_created_idx on public.products(store_id, created_at desc);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  store_id uuid not null references public.stores(id) on delete cascade,
  image_url text not null,
  kind text not null default 'original' check (kind in ('original','front_facing','detail')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
grant select on public.product_images to anon;
grant select, insert, update, delete on public.product_images to authenticated;
grant all on public.product_images to service_role;
alter table public.product_images enable row level security;
create index product_images_product_id_idx on public.product_images(product_id);
create index product_images_store_id_idx on public.product_images(store_id);

create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  store_id uuid not null references public.stores(id) on delete cascade,
  size text not null,
  color_name text not null,
  color_hex text not null default '#151515',
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  unique(product_id, size, color_name)
);
grant select on public.product_variants to anon;
grant select, insert, update, delete on public.product_variants to authenticated;
grant all on public.product_variants to service_role;
alter table public.product_variants enable row level security;
create index product_variants_product_id_idx on public.product_variants(product_id);
create index product_variants_store_id_idx on public.product_variants(store_id);

create table public.kiosk_devices (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  name text not null,
  location text not null default '',
  access_code text not null unique,
  online boolean not null default false,
  enabled boolean not null default true,
  idle_timeout_seconds integer not null default 60,
  session_duration_seconds integer not null default 180,
  last_seen_at timestamptz,
  created_at timestamptz not null default now()
);
grant select, insert, update, delete on public.kiosk_devices to authenticated;
grant all on public.kiosk_devices to service_role;
alter table public.kiosk_devices enable row level security;
create index kiosk_devices_store_id_idx on public.kiosk_devices(store_id);

create table public.kiosk_sessions (
  id uuid primary key default gen_random_uuid(),
  kiosk_device_id uuid not null references public.kiosk_devices(id) on delete cascade,
  store_id uuid not null references public.stores(id) on delete cascade,
  started_at timestamptz not null default now(),
  ended_at timestamptz,
  products_viewed integer not null default 0
);
grant select, insert, update on public.kiosk_sessions to authenticated;
grant all on public.kiosk_sessions to service_role;
alter table public.kiosk_sessions enable row level security;
create index kiosk_sessions_device_id_idx on public.kiosk_sessions(kiosk_device_id);
create index kiosk_sessions_store_started_idx on public.kiosk_sessions(store_id, started_at desc);

create table public.tryon_sessions (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  kiosk_session_id uuid references public.kiosk_sessions(id) on delete set null,
  product_id uuid references public.products(id) on delete set null,
  provider_session_id text,
  status text not null default 'created' check (status in ('created','active','completed','failed')),
  started_at timestamptz not null default now(),
  ended_at timestamptz
);
grant select, insert, update on public.tryon_sessions to authenticated;
grant all on public.tryon_sessions to service_role;
alter table public.tryon_sessions enable row level security;
create index tryon_sessions_store_started_idx on public.tryon_sessions(store_id, started_at desc);
create index tryon_sessions_kiosk_session_id_idx on public.tryon_sessions(kiosk_session_id);
create index tryon_sessions_product_id_idx on public.tryon_sessions(product_id);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  plan text not null default 'Studio' check (plan in ('Studio','Boutique','Flagship')),
  status text not null default 'trialing' check (status in ('trialing','active','past_due','cancelled')),
  price_cents integer not null default 0,
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  unique(store_id)
);
grant select on public.subscriptions to authenticated;
grant all on public.subscriptions to service_role;
alter table public.subscriptions enable row level security;
create index subscriptions_store_id_idx on public.subscriptions(store_id);

create table public.usage_logs (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  event_type text not null,
  units numeric not null default 1,
  provider_cost_cents integer not null default 0,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
grant select on public.usage_logs to authenticated;
grant all on public.usage_logs to service_role;
alter table public.usage_logs enable row level security;
create index usage_logs_store_created_idx on public.usage_logs(store_id, created_at desc);

create table public.platform_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
grant select on public.platform_settings to authenticated;
grant all on public.platform_settings to service_role;
alter table public.platform_settings enable row level security;

create table public.demo_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  store_name text not null,
  phone text,
  message text,
  created_at timestamptz not null default now()
);
grant select on public.demo_requests to authenticated;
grant all on public.demo_requests to service_role;
alter table public.demo_requests enable row level security;
create index demo_requests_created_idx on public.demo_requests(created_at desc);

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create or replace function public.user_store_ids()
returns setof uuid language sql stable security definer set search_path = public as $$
  select store_id from public.store_members where user_id = (select auth.uid())
$$;
revoke execute on function public.user_store_ids() from public, anon;
grant execute on function public.user_store_ids() to authenticated, service_role;

create or replace function public.is_store_member(_store_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.store_members where store_id = _store_id and user_id = (select auth.uid()))
$$;
revoke execute on function public.is_store_member(uuid) from public, anon;
grant execute on function public.is_store_member(uuid) to authenticated, service_role;

create or replace function public.is_store_owner(_store_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.store_members where store_id = _store_id and user_id = (select auth.uid()) and member_role = 'owner')
$$;
revoke execute on function public.is_store_owner(uuid) from public, anon;
grant execute on function public.is_store_owner(uuid) to authenticated, service_role;

create policy "Own profile or platform admin" on public.profiles for select to authenticated using (id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'super_admin')));
create policy "Own profile update" on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "Own roles or platform admin" on public.user_roles for select to authenticated using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'super_admin')));
create policy "Public active store identity" on public.stores for select to anon using (status = 'active');
create policy "Members and admins read stores" on public.stores for select to authenticated using ((select public.is_store_member(id)) or (select public.has_role((select auth.uid()), 'super_admin')));
create policy "Owners update stores" on public.stores for update to authenticated using ((select public.is_store_owner(id)) or (select public.has_role((select auth.uid()), 'super_admin'))) with check ((select public.is_store_owner(id)) or (select public.has_role((select auth.uid()), 'super_admin')));
create policy "Owners create stores" on public.stores for insert to authenticated with check ((select public.has_role((select auth.uid()), 'super_admin')));
create policy "Admins delete stores" on public.stores for delete to authenticated using ((select public.has_role((select auth.uid()), 'super_admin')));
create policy "Membership visibility" on public.store_members for select to authenticated using (user_id = (select auth.uid()) or store_id in (select public.user_store_ids()) or (select public.has_role((select auth.uid()), 'super_admin')));
create policy "Owners add members" on public.store_members for insert to authenticated with check ((select public.is_store_owner(store_id)) or (select public.has_role((select auth.uid()), 'super_admin')));
create policy "Owners update members" on public.store_members for update to authenticated using ((select public.is_store_owner(store_id)) or (select public.has_role((select auth.uid()), 'super_admin'))) with check ((select public.is_store_owner(store_id)) or (select public.has_role((select auth.uid()), 'super_admin')));
create policy "Owners remove members" on public.store_members for delete to authenticated using ((select public.is_store_owner(store_id)) or (select public.has_role((select auth.uid()), 'super_admin')));

create policy "Public enabled categories" on public.categories for select to anon using (enabled and exists (select 1 from public.stores s where s.id = store_id and s.status = 'active'));
create policy "Members read categories" on public.categories for select to authenticated using ((select public.is_store_member(store_id)) or (select public.has_role((select auth.uid()), 'super_admin')) or (enabled and exists (select 1 from public.stores s where s.id = store_id and s.status = 'active')));
create policy "Members add categories" on public.categories for insert to authenticated with check ((select public.is_store_member(store_id)));
create policy "Members edit categories" on public.categories for update to authenticated using ((select public.is_store_member(store_id))) with check ((select public.is_store_member(store_id)));
create policy "Members delete categories" on public.categories for delete to authenticated using ((select public.is_store_member(store_id)));

create policy "Public enabled products" on public.products for select to anon using (enabled and exists (select 1 from public.stores s where s.id = store_id and s.status = 'active'));
create policy "Members read products" on public.products for select to authenticated using ((select public.is_store_member(store_id)) or (select public.has_role((select auth.uid()), 'super_admin')) or (enabled and exists (select 1 from public.stores s where s.id = store_id and s.status = 'active')));
create policy "Members add products" on public.products for insert to authenticated with check ((select public.is_store_member(store_id)));
create policy "Members edit products" on public.products for update to authenticated using ((select public.is_store_member(store_id))) with check ((select public.is_store_member(store_id)));
create policy "Members delete products" on public.products for delete to authenticated using ((select public.is_store_member(store_id)));
create policy "Public product images" on public.product_images for select to anon using (exists (select 1 from public.products p join public.stores s on s.id = p.store_id where p.id = product_id and p.enabled and s.status = 'active'));
create policy "Members read product images" on public.product_images for select to authenticated using ((select public.is_store_member(store_id)) or (select public.has_role((select auth.uid()), 'super_admin')) or exists (select 1 from public.products p where p.id = product_id and p.enabled));
create policy "Members add product images" on public.product_images for insert to authenticated with check ((select public.is_store_member(store_id)));
create policy "Members edit product images" on public.product_images for update to authenticated using ((select public.is_store_member(store_id))) with check ((select public.is_store_member(store_id)));
create policy "Members delete product images" on public.product_images for delete to authenticated using ((select public.is_store_member(store_id)));
create policy "Public product variants" on public.product_variants for select to anon using (exists (select 1 from public.products p join public.stores s on s.id = p.store_id where p.id = product_id and p.enabled and s.status = 'active'));
create policy "Members read variants" on public.product_variants for select to authenticated using ((select public.is_store_member(store_id)) or (select public.has_role((select auth.uid()), 'super_admin')) or exists (select 1 from public.products p where p.id = product_id and p.enabled));
create policy "Members add variants" on public.product_variants for insert to authenticated with check ((select public.is_store_member(store_id)));
create policy "Members edit variants" on public.product_variants for update to authenticated using ((select public.is_store_member(store_id))) with check ((select public.is_store_member(store_id)));
create policy "Members delete variants" on public.product_variants for delete to authenticated using ((select public.is_store_member(store_id)));

create policy "Members manage kiosks read" on public.kiosk_devices for select to authenticated using ((select public.is_store_member(store_id)) or (select public.has_role((select auth.uid()), 'super_admin')));
create policy "Members manage kiosks insert" on public.kiosk_devices for insert to authenticated with check ((select public.is_store_member(store_id)));
create policy "Members manage kiosks update" on public.kiosk_devices for update to authenticated using ((select public.is_store_member(store_id))) with check ((select public.is_store_member(store_id)));
create policy "Members manage kiosks delete" on public.kiosk_devices for delete to authenticated using ((select public.is_store_member(store_id)));
create policy "Members read kiosk sessions" on public.kiosk_sessions for select to authenticated using ((select public.is_store_member(store_id)) or (select public.has_role((select auth.uid()), 'super_admin')));
create policy "Members add kiosk sessions" on public.kiosk_sessions for insert to authenticated with check ((select public.is_store_member(store_id)));
create policy "Members edit kiosk sessions" on public.kiosk_sessions for update to authenticated using ((select public.is_store_member(store_id)));
create policy "Members read tryons" on public.tryon_sessions for select to authenticated using ((select public.is_store_member(store_id)) or (select public.has_role((select auth.uid()), 'super_admin')));
create policy "Members add tryons" on public.tryon_sessions for insert to authenticated with check ((select public.is_store_member(store_id)));
create policy "Members edit tryons" on public.tryon_sessions for update to authenticated using ((select public.is_store_member(store_id)));
create policy "Members and admins read subscriptions" on public.subscriptions for select to authenticated using ((select public.is_store_owner(store_id)) or (select public.has_role((select auth.uid()), 'super_admin')));
create policy "Members and admins read usage" on public.usage_logs for select to authenticated using ((select public.is_store_member(store_id)) or (select public.has_role((select auth.uid()), 'super_admin')));
create policy "Admins read platform settings" on public.platform_settings for select to authenticated using ((select public.has_role((select auth.uid()), 'super_admin')));
create policy "Admins read demo requests" on public.demo_requests for select to authenticated using ((select public.has_role((select auth.uid()), 'super_admin')));

create or replace function public.handle_new_fittora_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  new_store_id uuid := gen_random_uuid();
  store_label text := coalesce(nullif(trim(new.raw_user_meta_data ->> 'store_name'), ''), 'My Store');
begin
  insert into public.profiles (id, display_name) values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''));
  insert into public.user_roles (user_id, role) values (new.id, 'store_owner');
  insert into public.stores (id, name, slug) values (new_store_id, store_label, lower(regexp_replace(store_label, '[^a-zA-Z0-9]+', '-', 'g')) || '-' || substring(new_store_id::text, 1, 8));
  insert into public.store_members (store_id, user_id, member_role) values (new_store_id, new.id, 'owner');
  insert into public.subscriptions (store_id, plan, status, price_cents, current_period_end) values (new_store_id, 'Studio', 'trialing', 14900, now() + interval '14 days');
  insert into public.categories (store_id, name, sort_order) values (new_store_id, 'Women', 1), (new_store_id, 'Men', 2), (new_store_id, 'Kids', 3), (new_store_id, 'New Arrivals', 4), (new_store_id, 'Featured Collection', 5);
  return new;
end;
$$;
create trigger on_auth_user_created_fittora after insert on auth.users for each row execute procedure public.handle_new_fittora_user();

insert into public.stores (id, name, slug, location, status) values
('10000000-0000-0000-0000-000000000001','Atelier No. 8','atelier-no-8','Tashkent','active'),
('10000000-0000-0000-0000-000000000002','NOMA Studio','noma-studio','Almaty','active'),
('10000000-0000-0000-0000-000000000003','FORME','forme','Dubai','suspended');
insert into public.categories (id, store_id, name, description, image_url, sort_order) values
('20000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','Women','Modern essentials','/images/fittora-women.jpg',1),
('20000000-0000-0000-0000-000000000002','10000000-0000-0000-0000-000000000001','Men','Considered tailoring','/images/fittora-men.jpg',2),
('20000000-0000-0000-0000-000000000003','10000000-0000-0000-0000-000000000001','Kids','Everyday comfort','/images/fittora-kids.jpg',3),
('20000000-0000-0000-0000-000000000004','10000000-0000-0000-0000-000000000001','New Arrivals','The latest edit','/images/product-white-shirt.jpg',4),
('20000000-0000-0000-0000-000000000005','10000000-0000-0000-0000-000000000001','Featured Collection','Most loved pieces','/images/product-camel-coat.jpg',5),
('20000000-0000-0000-0000-000000000006','10000000-0000-0000-0000-000000000002','Women','NOMA womenswear','/images/fittora-women.jpg',1),
('20000000-0000-0000-0000-000000000007','10000000-0000-0000-0000-000000000002','Men','NOMA menswear','/images/fittora-men.jpg',2),
('20000000-0000-0000-0000-000000000008','10000000-0000-0000-0000-000000000002','Kids','NOMA kids','/images/fittora-kids.jpg',3),
('20000000-0000-0000-0000-000000000009','10000000-0000-0000-0000-000000000003','Women','FORME womenswear','/images/fittora-women.jpg',1),
('20000000-0000-0000-0000-000000000010','10000000-0000-0000-0000-000000000003','Men','FORME menswear','/images/fittora-men.jpg',2);
insert into public.products (id, store_id, category_id, name, description, price_cents, sku, garment_type, stock_quantity, enabled, featured, ai_status) values
('30000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001','Aria Belted Wool Coat','A refined belted silhouette in soft wool.',18900,'AT-0001','Outerwear',18,true,true,'ready'),
('30000000-0000-0000-0000-000000000002','10000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000002','The Sculpted Blazer','Precise tailoring with a relaxed shoulder.',12900,'AT-0002','Tailoring',14,true,true,'ready'),
('30000000-0000-0000-0000-000000000003','10000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000002','Essential Cotton Shirt','Crisp cotton and effortless proportions.',7900,'AT-0003','Shirts',28,true,true,'ready'),
('30000000-0000-0000-0000-000000000004','10000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000002','Straight Leg Denim','A clean straight leg in light-wash denim.',9500,'AT-0004','Denim',22,true,false,'ready'),
('30000000-0000-0000-0000-000000000005','10000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001','Lumière Satin Dress','Fluid satin with a bias-cut drape.',14900,'AT-0005','Dresses',9,true,true,'ready'),
('30000000-0000-0000-0000-000000000006','10000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000002','Cloud Cashmere Knit','An exceptionally soft everyday crewneck.',11000,'AT-0006','Knitwear',17,true,true,'ready'),
('30000000-0000-0000-0000-000000000007','10000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001','Milano Longline Coat','Longline outerwear for quiet elegance.',19900,'AT-0007','Outerwear',8,true,false,'ready'),
('30000000-0000-0000-0000-000000000008','10000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000002','Noir Evening Blazer','An evening layer with sculptural lines.',13900,'AT-0008','Tailoring',12,true,false,'processing'),
('30000000-0000-0000-0000-000000000009','10000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001','Relaxed Oxford Shirt','Relaxed cotton with a polished finish.',8500,'AT-0009','Shirts',31,true,false,'pending'),
('30000000-0000-0000-0000-000000000010','10000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001','Champagne Drape Dress','An elegant midi in champagne satin.',15900,'AT-0010','Dresses',7,true,true,'ready'),
('30000000-0000-0000-0000-000000000011','10000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000006','NOMA Wrap Coat','Soft structure and a clean wrap closure.',17900,'NO-0001','Outerwear',13,true,true,'ready'),
('30000000-0000-0000-0000-000000000012','10000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000007','Studio Blazer','Everyday tailoring in deep black.',11900,'NO-0002','Tailoring',16,true,false,'ready'),
('30000000-0000-0000-0000-000000000013','10000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000007','Daily Poplin Shirt','An easy poplin staple.',6900,'NO-0003','Shirts',26,true,false,'ready'),
('30000000-0000-0000-0000-000000000014','10000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000007','High Rise Denim','High-rise denim with a straight cut.',9900,'NO-0004','Denim',19,true,false,'ready'),
('30000000-0000-0000-0000-000000000015','10000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000006','Serene Slip Dress','Minimal satin with an elegant fall.',13900,'NO-0005','Dresses',11,true,true,'ready'),
('30000000-0000-0000-0000-000000000016','10000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000007','Ribbed Cashmere','A fine ribbed knit in oatmeal.',10500,'NO-0006','Knitwear',15,true,false,'ready'),
('30000000-0000-0000-0000-000000000017','10000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000006','Weekend Coat','An easy layer for changing seasons.',16900,'NO-0007','Outerwear',10,true,false,'ready'),
('30000000-0000-0000-0000-000000000018','10000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000007','Soft Cotton Shirt','Breathable cotton with a relaxed fit.',7500,'NO-0008','Shirts',24,true,false,'ready'),
('30000000-0000-0000-0000-000000000019','10000000-0000-0000-0000-000000000003','20000000-0000-0000-0000-000000000009','FORME Camel Coat','A clean, minimal camel coat.',18500,'FO-0001','Outerwear',6,true,true,'ready'),
('30000000-0000-0000-0000-000000000020','10000000-0000-0000-0000-000000000003','20000000-0000-0000-0000-000000000010','FORME Black Blazer','Sharp lines and a soft shoulder.',13500,'FO-0002','Tailoring',9,true,true,'ready'),
('30000000-0000-0000-0000-000000000021','10000000-0000-0000-0000-000000000003','20000000-0000-0000-0000-000000000010','Signature White Shirt','A crisp wardrobe foundation.',8200,'FO-0003','Shirts',20,true,false,'ready'),
('30000000-0000-0000-0000-000000000022','10000000-0000-0000-0000-000000000003','20000000-0000-0000-0000-000000000010','Column Denim','A long, clean denim silhouette.',10200,'FO-0004','Denim',14,true,false,'ready'),
('30000000-0000-0000-0000-000000000023','10000000-0000-0000-0000-000000000003','20000000-0000-0000-0000-000000000009','Sculpted Satin Dress','A sculpted take on fluid satin.',15500,'FO-0005','Dresses',5,true,false,'ready'),
('30000000-0000-0000-0000-000000000024','10000000-0000-0000-0000-000000000003','20000000-0000-0000-0000-000000000010','Featherweight Knit','Light knitwear for layering.',9900,'FO-0006','Knitwear',18,true,false,'ready'),
('30000000-0000-0000-0000-000000000025','10000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000003','Kids Camel Coat','A smaller take on our classic coat.',8900,'AT-K001','Outerwear',12,true,false,'ready'),
('30000000-0000-0000-0000-000000000026','10000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000003','Kids Cotton Shirt','Easy cotton for everyday movement.',4900,'AT-K002','Shirts',20,true,false,'ready'),
('30000000-0000-0000-0000-000000000027','10000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000003','Kids Denim','Soft, durable straight-leg denim.',5900,'AT-K003','Denim',18,true,false,'ready'),
('30000000-0000-0000-0000-000000000028','10000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000008','Kids Oatmeal Knit','A gentle knit for cooler days.',5500,'NO-K001','Knitwear',14,true,false,'ready'),
('30000000-0000-0000-0000-000000000029','10000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000008','Kids Studio Blazer','A playful tailored layer.',6900,'NO-K002','Tailoring',8,true,false,'ready'),
('30000000-0000-0000-0000-000000000030','10000000-0000-0000-0000-000000000003','20000000-0000-0000-0000-000000000009','FORME Occasion Dress','A special-occasion satin midi.',9900,'FO-K001','Dresses',7,false,false,'failed');
insert into public.product_images (product_id, store_id, image_url, kind) select id, store_id, case when name ilike '%coat%' then '/images/product-camel-coat.jpg' when name ilike '%blazer%' then '/images/product-black-blazer.jpg' when name ilike '%shirt%' then '/images/product-white-shirt.jpg' when name ilike '%denim%' then '/images/product-denim.jpg' when name ilike '%dress%' then '/images/product-satin-dress.jpg' else '/images/product-cashmere.jpg' end, 'front_facing' from public.products;
insert into public.product_variants (product_id, store_id, size, color_name, color_hex, stock_quantity) select id, store_id, size_value, 'Camel', '#B9A078', stock_quantity from public.products cross join lateral (select unnest(array['XS','S','M','L','XL']) as size_value) sizes;
insert into public.kiosk_devices (id, store_id, name, location, access_code, online, enabled, last_seen_at) values
('40000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','Atelier Main Floor','Entrance · Level 1','FIT-7K2P-9Q',true,true,now()),
('40000000-0000-0000-0000-000000000002','10000000-0000-0000-0000-000000000001','Women’s Studio','Women’s · Level 2','FIT-4M8R-2A',true,true,now()),
('40000000-0000-0000-0000-000000000003','10000000-0000-0000-0000-000000000001','Fitting Lounge','Fitting rooms · Level 1','FIT-6D3N-5L',false,false,now() - interval '18 minutes');
insert into public.subscriptions (store_id, plan, status, price_cents, current_period_end) values
('10000000-0000-0000-0000-000000000001','Flagship','active',39900,now() + interval '24 days'),
('10000000-0000-0000-0000-000000000002','Boutique','active',24900,now() + interval '19 days'),
('10000000-0000-0000-0000-000000000003','Studio','cancelled',14900,now() - interval '2 days');
insert into public.tryon_sessions (store_id, product_id, status, started_at, ended_at) values
('10000000-0000-0000-0000-000000000001','30000000-0000-0000-0000-000000000001','completed',now()-interval '2 hours',now()-interval '2 hours'+interval '3 minutes'),
('10000000-0000-0000-0000-000000000001','30000000-0000-0000-0000-000000000005','completed',now()-interval '4 hours',now()-interval '4 hours'+interval '4 minutes'),
('10000000-0000-0000-0000-000000000002','30000000-0000-0000-0000-000000000011','completed',now()-interval '1 day',now()-interval '1 day'+interval '3 minutes');
insert into public.usage_logs (store_id, event_type, units, provider_cost_cents, created_at) values
('10000000-0000-0000-0000-000000000001','tryon_session',12840,38520,now()),
('10000000-0000-0000-0000-000000000002','tryon_session',8240,24720,now()),
('10000000-0000-0000-0000-000000000003','tryon_session',3160,9480,now()-interval '3 days');
insert into public.platform_settings (key, value) values ('tryon_provider', '{"provider":"anywear","configured":false}'), ('supported_sizes', '["XS","S","M","L","XL","XXL"]');