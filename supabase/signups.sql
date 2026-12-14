-- =====================================================================
-- BEEF · tabla de la lista de espera (signups) — COPIA DOCUMENTAL
-- =====================================================================
-- La base real YA EXISTE y está probada (proyecto smgzkyqilbkrgqbcvpcp, región UE).
-- Este archivo documenta el CONTRATO que usa la web (js/form.js). Está reconstruido
-- a partir de ese contrato, no exportado de la base: si difiere en algún detalle,
-- manda la base. NO lo ejecutes sobre el proyecto existente; sirve para recrear la
-- tabla en un proyecto nuevo o para revisar qué se guarda.
--
-- Cuerpo que envía la web (POST /rest/v1/signups, Prefer: return=minimal):
--   email, role, tiktok, instagram, youtube, twitch, x, consent,
--   consent_version, lang, ua
-- Respuestas: 201 alta · 409 ya existía (la web lo trata como éxito) · 400/401/403 rechazo.
-- =====================================================================

create table if not exists public.signups (
  id               bigint generated always as identity primary key,
  created_at       timestamptz not null default now(),
  email            text not null,
  role             text not null,
  tiktok           text,
  instagram        text,
  youtube          text,
  twitch           text,
  x                text,
  consent          boolean not null,
  consent_version  text not null,
  lang             text,
  ua               text,

  constraint signups_email_lower   check (email = lower(email)),
  constraint signups_email_len     check (char_length(email) between 6 and 254),
  constraint signups_email_format  check (email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'),
  constraint signups_role          check (role in ('troll', 'creator', 'both')),
  constraint signups_tiktok        check (tiktok    is null or tiktok    ~ '^[A-Za-z0-9._]{1,30}$'),
  constraint signups_instagram     check (instagram is null or instagram ~ '^[A-Za-z0-9._]{1,30}$'),
  constraint signups_youtube       check (youtube   is null or youtube   ~ '^[A-Za-z0-9._-]{1,50}$'),
  constraint signups_twitch        check (twitch    is null or twitch    ~ '^[A-Za-z0-9_]{1,25}$'),
  constraint signups_x             check (x         is null or x         ~ '^[A-Za-z0-9_]{1,15}$'),
  constraint signups_consent_true  check (consent = true),
  constraint signups_consent_ver   check (char_length(consent_version) between 1 and 40),
  constraint signups_lang_len      check (lang is null or char_length(lang) <= 35),
  constraint signups_ua_len        check (ua   is null or char_length(ua)   <= 120)
);

-- Un correo, una vez (en minúsculas). El duplicado devuelve 409 en la API.
create unique index if not exists signups_email_key on public.signups (email);

-- ---------------------------------------------------------------------
-- Seguridad: RLS activado y SOLO INSERT para anónimos. Sin SELECT/UPDATE/DELETE.
-- ---------------------------------------------------------------------
alter table public.signups enable row level security;

revoke all on table public.signups from anon, authenticated;
grant insert (email, role, tiktok, instagram, youtube, twitch, x, consent, consent_version, lang, ua)
  on table public.signups to anon;

drop policy if exists "anon_insert_only" on public.signups;
create policy "anon_insert_only" on public.signups
  for insert to anon
  with check (consent = true);
-- No hay políticas de SELECT, UPDATE ni DELETE: con la clave publicable nadie puede leer,
-- cambiar ni borrar la lista. Tú la ves desde el panel de Supabase (rol de servicio).

-- ---------------------------------------------------------------------
-- OPCIONAL · tope simple contra abusos (sin servicios extra). NO forma parte del
-- contrato probado: actívalo solo si ves altas masivas. Rechaza altas cuando ya ha
-- habido más de N en el último minuto en total (la web mostrará el error genérico).
-- ---------------------------------------------------------------------
-- create or replace function public.signups_throttle()
-- returns trigger
-- language plpgsql
-- security definer
-- set search_path = public
-- as $$
-- begin
--   if (select count(*) from public.signups where created_at > now() - interval '1 minute') >= 60 then
--     raise exception 'beef_rate_limit' using errcode = 'P0001';
--   end if;
--   new.email := lower(trim(new.email));
--   new.created_at := now();
--   return new;
-- end;
-- $$;
-- drop trigger if exists signups_throttle on public.signups;
-- create trigger signups_throttle before insert on public.signups
--   for each row execute function public.signups_throttle();
