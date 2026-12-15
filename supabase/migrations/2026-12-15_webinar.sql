-- BEEF landing · WEBINAR PARA CREADORES: registro con formulario, acceso personal limitado y registro de visionado.
-- Nombre de la migracion: webinar. Se guarda aqui como referencia.
-- ESTADO: APLICADA el 15/12/2026
--
-- Reglas:
--  * Para ver el webinar hay que rellenar el formulario. Cada persona recibe un enlace personal (token).
--  * «Limitado» es un limite REAL: el acceso dura dias_acceso (7) desde el registro. Pasado el plazo el video no se abre.
--    Para dar mas tiempo a alguien: cambia su caduca_at en webinar_registros.
--  * Se guarda por tramos de 10 s que partes ha visto cada persona. Saltar hacia delante NO cuenta como visto.
--    «Completo» = ha visto al menos el 95 % (umbral) de los tramos que cuentan. Las 7 pausas de ejercicio (46 s de
--    cronometro) no cuentan: saltarselas no impide completarlo.
--  * Para ver quien lo ha visto: Table Editor -> vista webinar_quien_lo_ha_visto (y webinar_resumen).
--  * La clave de descifrado del video va en webinar_videos.clave: NO esta en este archivo (el repositorio es publico).

-- ---------- Video ----------
create table if not exists public.webinar_videos (
  id           text primary key check (id ~ '^[a-z0-9-]{1,40}$'),
  duracion_s   numeric not null check (duracion_s > 0),
  trozo_s      integer not null default 6 check (trozo_s > 0),
  base_url     text not null check (base_url ~ '^https?://[^[:space:]]+/$'),
  clave        text not null check (clave ~ '^[0-9a-f]{32}$'),
  no_cuentan   integer[] not null default '{}',
  umbral       numeric not null default 0.95 check (umbral > 0 and umbral <= 1),
  dias_acceso  integer not null default 7 check (dias_acceso between 1 and 365)
);
comment on table public.webinar_videos is 'Configuracion del webinar. dias_acceso = cuantos dias puede verlo cada persona desde que se registra (solo afecta a registros nuevos). clave = secreto del video, no lo compartas.';

-- ---------- Registros ----------
create table if not exists public.webinar_registros (
  id                bigint generated always as identity primary key,
  created_at        timestamptz not null default now(),
  video             text not null default 'creadores-1' references public.webinar_videos(id),
  email             text not null check (email = lower(btrim(email)) and char_length(email) between 6 and 254),
  alias             text not null check (char_length(alias) between 2 and 40),
  main_platform     text not null check (main_platform in ('tiktok','twitch','instagram','youtube','kick','x','other','none')),
  live_experience   text not null check (live_experience in ('none','occasional','regular')),
  marketing_opt_in  boolean not null default false,
  consent_at        timestamptz not null default now(),
  consent_version   text not null check (char_length(consent_version) between 1 and 40),
  lang text, ua text, utm_source text, utm_medium text, utm_campaign text,
  token             uuid not null default gen_random_uuid() unique,
  caduca_at         timestamptz not null,
  correo_at         timestamptz,
  entradas          integer not null default 0,
  primera_entrada_at timestamptz,
  ultima_entrada_at timestamptz,
  primer_play_at    timestamptz,
  ultimo_visto_at   timestamptz,
  tramos            text not null default '' check (tramos ~ '^[01]*$'),
  posicion_s        integer not null default 0 check (posicion_s >= 0),
  lejos_s           integer not null default 0 check (lejos_s >= 0),
  porcentaje        numeric(5,1) not null default 0 check (porcentaje between 0 and 100),
  completado_at     timestamptz,
  constraint webinar_registro_unico unique (video, email)
);
comment on table public.webinar_registros is 'Una fila por persona registrada en el webinar. Miralo mejor en la vista webinar_quien_lo_ha_visto. Para ampliar el acceso de alguien, cambia caduca_at.';
comment on column public.webinar_registros.token is 'Codigo secreto del enlace personal. No lo compartas.';
comment on column public.webinar_registros.tramos is 'Un caracter por cada 10 s de video: 1 = visto, 0 = no visto.';
comment on column public.webinar_registros.completado_at is 'Cuando llego a ver el webinar completo (95 % de los tramos que cuentan).';

alter table public.webinar_videos enable row level security;
alter table public.webinar_registros enable row level security;
revoke all on table public.webinar_videos, public.webinar_registros from anon, authenticated;
grant select, insert, update, delete on table public.webinar_videos, public.webinar_registros to service_role;

-- ---------- Alta ----------
-- Persona nueva: crea el acceso y devuelve el token (la pagina abre el video en el momento).
-- Correo ya registrado: NO devuelve el token; solo se reenvia el enlace a ese correo (asi nadie entra con el correo de otro).
create or replace function public.webinar_registrar(p jsonb)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare r public.webinar_registros; v public.webinar_videos; nuevo boolean := false; enviar boolean := false;
begin
  select * into strict v from public.webinar_videos where id = 'creadores-1';
  insert into public.webinar_registros (video, email, alias, main_platform, live_experience, marketing_opt_in, consent_version,
      lang, ua, utm_source, utm_medium, utm_campaign, caduca_at, correo_at)
  values (v.id, p->>'email', p->>'alias', p->>'main_platform', p->>'live_experience', coalesce((p->>'marketing_opt_in')::boolean, false),
      p->>'consent_version', p->>'lang', p->>'ua', p->>'utm_source', p->>'utm_medium', p->>'utm_campaign',
      now() + make_interval(days => v.dias_acceso), now())
  on conflict on constraint webinar_registro_unico do nothing
  returning * into r;
  if found then
    nuevo := true; enviar := true;
  else
    select * into r from public.webinar_registros where video = v.id and email = p->>'email' for update;
    -- Reenvio: como mucho uno cada 10 minutos, y solo si el acceso sigue abierto.
    if r.caduca_at > now() and (r.correo_at is null or r.correo_at < now() - interval '10 minutes') then
      enviar := true;
      update public.webinar_registros set correo_at = now() where id = r.id;
    end if;
  end if;
  return jsonb_build_object('id', r.id, 'nuevo', nuevo, 'enviar', enviar, 'token', r.token, 'alias', r.alias,
    'caduca_at', r.caduca_at, 'caducado', r.caduca_at <= now());
end $$;

-- ---------- Abrir la pagina con el enlace personal ----------
create or replace function public.webinar_entrar(p_token uuid)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare r public.webinar_registros; v public.webinar_videos;
begin
  select * into r from public.webinar_registros where token = p_token for update;
  if not found then return jsonb_build_object('estado', 'invalido'); end if;
  if r.caduca_at <= now() then return jsonb_build_object('estado', 'caducado'); end if;
  select * into v from public.webinar_videos where id = r.video;
  update public.webinar_registros set entradas = entradas + 1, primera_entrada_at = coalesce(primera_entrada_at, now()), ultima_entrada_at = now() where id = r.id;
  return jsonb_build_object('estado', 'ok', 'caduca_at', r.caduca_at, 'duracion_s', v.duracion_s, 'posicion_s', r.posicion_s,
    'tramos', r.tramos, 'porcentaje', r.porcentaje, 'completo', r.completado_at is not null);
end $$;

-- ---------- Video: solo con un acceso vigente ----------
create or replace function public.webinar_medio(p_token uuid)
returns jsonb
language sql security definer set search_path = public as $$
  select jsonb_build_object('duracion_s', v.duracion_s, 'trozo_s', v.trozo_s, 'base_url', v.base_url, 'clave', v.clave)
  from public.webinar_registros r join public.webinar_videos v on v.id = r.video
  where r.token = p_token and r.caduca_at > now();
$$;

-- ---------- Progreso ----------
-- p_tramos: todos los tramos vistos en esta visita ('0' y '1'). Se suman a los anteriores.
-- Tope: no puede sumar mas tramos que el tiempo real transcurrido x 2 (velocidad maxima), asi que no vale con
-- mandar «todo visto» de golpe. Lo que no cabe se acepta en el siguiente aviso, porque la pagina manda siempre todo.
create or replace function public.webinar_progreso(p_token uuid, p_tramos text, p_posicion integer)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  r public.webinar_registros; v public.webinar_videos;
  n integer; cupo integer; i integer; nuevo text := ''; a text; b text; vistos integer := 0; total integer := 0; lejos integer; pct numeric;
begin
  select * into r from public.webinar_registros where token = p_token for update;
  if not found then return jsonb_build_object('estado', 'invalido'); end if;
  -- Si caduca a mitad de una reproduccion, se sigue anotando hasta 3 horas despues.
  if r.caduca_at + interval '3 hours' <= now() then return jsonb_build_object('estado', 'caducado'); end if;
  select * into v from public.webinar_videos where id = r.video;
  n := floor(v.duracion_s / 10);
  cupo := floor(extract(epoch from now() - greatest(r.created_at, r.ultima_entrada_at, r.ultimo_visto_at)) * 2 / 10) + 1;
  lejos := r.lejos_s;
  for i in 0 .. n - 1 loop
    a := coalesce(nullif(substr(r.tramos, i + 1, 1), ''), '0');
    b := coalesce(nullif(substr(coalesce(p_tramos, ''), i + 1, 1), ''), '0');
    if a <> '1' and b = '1' and cupo > 0 then a := '1'; cupo := cupo - 1; end if;
    if a = '1' then lejos := greatest(lejos, (i + 1) * 10); else a := '0'; end if;
    nuevo := nuevo || a;
    if not (i = any (v.no_cuentan)) then
      total := total + 1;
      if a = '1' then vistos := vistos + 1; end if;
    end if;
  end loop;
  pct := round(100.0 * vistos / greatest(total, 1), 1);
  update public.webinar_registros set
    tramos = nuevo, porcentaje = pct, lejos_s = lejos,
    posicion_s = least(greatest(coalesce(p_posicion, 0), 0), ceil(v.duracion_s)::integer),
    primer_play_at = coalesce(primer_play_at, now()), ultimo_visto_at = now(),
    completado_at = coalesce(completado_at, case when vistos >= v.umbral * total then now() end)
  where id = r.id returning * into r;
  return jsonb_build_object('estado', 'ok', 'porcentaje', r.porcentaje, 'completo', r.completado_at is not null);
end $$;

revoke all on function public.webinar_registrar(jsonb) from public, anon, authenticated;
revoke all on function public.webinar_entrar(uuid) from public, anon, authenticated;
revoke all on function public.webinar_medio(uuid) from public, anon, authenticated;
revoke all on function public.webinar_progreso(uuid, text, integer) from public, anon, authenticated;
grant execute on function public.webinar_registrar(jsonb) to service_role;
grant execute on function public.webinar_entrar(uuid) to service_role;
grant execute on function public.webinar_medio(uuid) to service_role;
grant execute on function public.webinar_progreso(uuid, text, integer) to service_role;

-- ---------- Lo que mira el propietario ----------
create or replace view public.webinar_quien_lo_ha_visto with (security_invoker = true) as
  select
    case when r.completado_at is not null then '1 · Visto completo'
         when r.primer_play_at is not null then '2 · Entró, no lo ha terminado'
         when r.primera_entrada_at is not null then '3 · Entró, no le dio al play'
         else '4 · Registrado, no ha entrado' end as estado,
    r.email, r.alias, r.main_platform as plataforma, r.porcentaje as porcentaje_visto,
    round(r.lejos_s / 60.0, 1) as minuto_mas_lejano, r.entradas as veces_que_entro,
    r.created_at as registrado, r.primera_entrada_at as primera_entrada, r.ultimo_visto_at as ultima_vez_viendolo,
    r.completado_at as completado, r.caduca_at as acceso_hasta,
    exists (select 1 from public.creator_applications c where c.email = r.email) as ha_enviado_candidatura,
    r.marketing_opt_in as acepta_novedades
  from public.webinar_registros r
  order by 1, r.created_at desc;
comment on view public.webinar_quien_lo_ha_visto is 'QUIEN HA VISTO EL WEBINAR: una fila por persona, con su estado, el porcentaje visto y hasta que minuto llego.';

create or replace view public.webinar_resumen with (security_invoker = true) as
  select estado, count(*) as personas, round(avg(porcentaje_visto), 1) as porcentaje_medio from public.webinar_quien_lo_ha_visto group by estado order by estado;
comment on view public.webinar_resumen is 'Cuantas personas hay en cada estado del webinar.';
revoke all on public.webinar_quien_lo_ha_visto, public.webinar_resumen from anon, authenticated;
grant select on public.webinar_quien_lo_ha_visto, public.webinar_resumen to service_role;

-- ---------- El formulario del webinar tambien entra en la lista de difusion y en el registro de correos ----------
alter table public.difusion drop constraint if exists difusion_origen_check;
alter table public.difusion add constraint difusion_origen_check check (origen <@ array['creator','community','investor','webinar']::text[]);
alter table public.difusion drop constraint if exists difusion_consent_source_check;
alter table public.difusion add constraint difusion_consent_source_check
  check (consent_source is null or consent_source in ('creator','community','investor','webinar','manual'));
alter table public.email_log drop constraint if exists email_log_kind_check;
alter table public.email_log add constraint email_log_kind_check
  check (kind in ('creator','community','investor','webinar','difusion_prueba','baja_confirmada'));
alter table public.email_log drop constraint if exists email_log_lead_table_check;
alter table public.email_log add constraint email_log_lead_table_check
  check (lead_table in ('creator_applications','leads_community','leads_investors','webinar_registros','difusion','difusion_envios'));

-- Igual que en la migracion difusion; solo cambia la lista de origenes admitidos.
create or replace function public.difusion_upsert(p_email text, p_origen text, p_opt_in boolean, p_consent_version text, p_at timestamptz default now())
returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  e text := lower(btrim(p_email));
  r public.difusion;
  nuevo boolean := false;
begin
  if e is null or char_length(e) < 6 or position('@' in e) = 0 then raise exception 'difusion_email_invalido'; end if;
  if p_origen not in ('creator','community','investor','webinar') then raise exception 'difusion_origen_invalido'; end if;

  select * into r from public.difusion where email = e for update;
  if not found then
    insert into public.difusion (email, created_at, origen, consent_marketing, consent_at, consent_version, consent_source, status)
    values (e, coalesce(p_at, now()), array[p_origen], coalesce(p_opt_in,false),
            case when p_opt_in then coalesce(p_at, now()) end,
            case when p_opt_in then left(p_consent_version, 40) end,
            case when p_opt_in then p_origen end,
            case when p_opt_in then 'activo' else 'sin_consentimiento' end)
    on conflict (email) do nothing
    returning * into r;
    if found then
      nuevo := true;
    else
      select * into r from public.difusion where email = e for update; -- carrera con otra peticion
    end if;
  end if;

  if not nuevo then
    if r.status = 'baja' then
      update public.difusion set origen = array(select distinct unnest(origen || array[p_origen]) order by 1)
      where id = r.id returning * into r;
    elsif coalesce(p_opt_in,false) then
      update public.difusion set
        origen = array(select distinct unnest(origen || array[p_origen]) order by 1),
        consent_marketing = true, consent_at = coalesce(p_at, now()),
        consent_version = left(p_consent_version, 40), consent_source = p_origen, status = 'activo'
      where id = r.id returning * into r;
    else
      update public.difusion set origen = array(select distinct unnest(origen || array[p_origen]) order by 1)
      where id = r.id returning * into r;
    end if;
  end if;

  return jsonb_build_object('id', r.id, 'status', r.status, 'consent', r.consent_marketing,
                            'token', r.unsubscribe_token, 'nuevo', nuevo);
end $$;
