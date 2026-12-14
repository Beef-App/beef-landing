-- BEEF landing · LISTA DE DIFUSION con BAJA automatica (RGPD art. 6.1.a + LSSI art. 21).
-- Aplicada en Supabase el 14/12/2026 con apply_migration (nombre: difusion). Se guarda aqui como referencia.
--
-- Reglas:
--  * Todo correo que llega por un formulario entra en la lista, pero SOLO se le envian novedades si
--    status = 'activo' Y consent_marketing = true (marco la casilla «Quiero recibir novedades de BEEF»).
--  * Sin la casilla: status 'sin_consentimiento' (se guarda, nunca se le envia difusion).
--  * Un formulario posterior CON la casilla sube el consentimiento (fecha, version y origen).
--    Un formulario posterior SIN la casilla no lo retira (dejar una casilla opcional sin marcar no es una baja).
--  * BAJA: status 'baja' + baja_at + baja_via ('respuesta' | 'enlace' | 'manual'). El registro se conserva
--    para respetar la oposicion. Nunca se reactiva solo: un formulario nuevo con la casilla NO saca a nadie de 'baja'.
--    Reactivar solo a mano y solo si la persona lo pide de forma expresa (ver LEEME.md).
--  * Las direcciones solo se guardan en public.difusion (y en las tablas de los formularios, que ya existian).

-- ---------- Extensiones para la tarea programada ----------
create extension if not exists pg_cron;
create extension if not exists pg_net schema extensions; -- en «extensions», no en public (aviso del linter; migracion difusion_pg_net_schema)

-- ---------- Lista ----------
create table if not exists public.difusion (
  id                 bigint generated always as identity primary key,
  email              text not null check (email = lower(btrim(email)) and char_length(email) between 6 and 254),
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  origen             text[] not null default '{}' check (origen <@ array['creator','community','investor']::text[]),
  consent_marketing  boolean not null default false,
  consent_at         timestamptz,
  consent_version    text,
  consent_source     text check (consent_source is null or consent_source in ('creator','community','investor','manual')),
  status             text not null default 'sin_consentimiento' check (status in ('activo','sin_consentimiento','baja')),
  baja_at            timestamptz,
  baja_via           text check (baja_via is null or baja_via in ('respuesta','enlace','manual')),
  unsubscribe_token  uuid not null default gen_random_uuid(),
  last_broadcast_at  timestamptz,
  constraint difusion_email_key unique (email),
  constraint difusion_token_key unique (unsubscribe_token),
  constraint difusion_activo_con_consentimiento check (status <> 'activo' or consent_marketing),
  constraint difusion_baja_con_fecha check (status <> 'baja' or (baja_at is not null and baja_via is not null))
);

comment on table public.difusion is 'LISTA DE DIFUSION. Una fila por correo que ha rellenado algun formulario de la web. Solo reciben novedades las filas con status = activo (que exige consent_marketing = true). Para dar de baja a mano: cambia status a baja (baja_at y baja_via se rellenan solos). NO borres filas en baja: sirven para no volver a escribir a quien se opuso (salvo que la persona pida el borrado).';
comment on column public.difusion.email is 'Correo en minusculas. Unico.';
comment on column public.difusion.origen is 'Formularios por los que ha llegado: creator (candidatura THE FIRST 100), community (descargas comunidad), investor (descarga inversores).';
comment on column public.difusion.consent_marketing is 'true = marco la casilla «Quiero recibir novedades de BEEF» (consentimiento expreso, LSSI art. 21).';
comment on column public.difusion.consent_at is 'Fecha en que dio (o renovo) el consentimiento para recibir novedades.';
comment on column public.difusion.consent_version is 'Version del texto de consentimiento / aviso de privacidad aceptado (p. ej. landing-2026-12-14).';
comment on column public.difusion.consent_source is 'Formulario en el que marco la casilla (creator, community, investor) o manual.';
comment on column public.difusion.status is 'activo = recibe novedades · sin_consentimiento = no marco la casilla, nunca recibe difusion · baja = pidio no recibir mas (no se le escribe nunca mas, ni bienvenida).';
comment on column public.difusion.baja_at is 'Cuando se dio de baja.';
comment on column public.difusion.baja_via is 'Como se dio de baja: respuesta (contesto BAJA), enlace (clic en el enlace del correo) o manual (lo cambiaste tu).';
comment on column public.difusion.unsubscribe_token is 'Codigo secreto del enlace personal de baja. No lo compartas.';
comment on column public.difusion.last_broadcast_at is 'Ultimo envio de difusion que recibio.';

-- updated_at y relleno automatico de la baja manual desde el Table Editor
create or replace function public.difusion_touch()
returns trigger language plpgsql set search_path = public as $$
begin
  new.email := lower(btrim(new.email));
  if tg_op = 'UPDATE' then
    new.updated_at := now();
    new.created_at := old.created_at;
    new.unsubscribe_token := old.unsubscribe_token;
  end if;
  if new.status = 'baja' then
    new.baja_at := coalesce(new.baja_at, now());
    new.baja_via := coalesce(new.baja_via, 'manual');
  end if;
  return new;
end $$;

drop trigger if exists difusion_touch on public.difusion;
create trigger difusion_touch before insert or update on public.difusion
  for each row execute function public.difusion_touch();

-- ---------- Cola de envios ----------
create table if not exists public.difusion_envios (
  id           bigint generated always as identity primary key,
  created_at   timestamptz not null default now(),
  asunto       text not null check (char_length(btrim(asunto)) between 1 and 150),
  html         text not null check (char_length(html) between 1 and 100000),
  texto        text not null check (char_length(texto) between 1 and 50000),
  estado       text not null default 'borrador' check (estado in ('borrador','prueba','enviar','enviando','enviado','cancelado')),
  enviados     integer not null default 0,
  errores      integer not null default 0,
  started_at   timestamptz,
  finished_at  timestamptz,
  notas        text
);

comment on table public.difusion_envios is 'COLA DE ENVIOS DE DIFUSION. Crea una fila con asunto, html y texto. Pon estado = prueba para recibirlo tu en launch.beefapp@gmail.com (vuelve solo a borrador). Cuando este bien, pon estado = enviar: en los siguientes 10 minutos empieza a salir (max 80 por pasada y 400 al dia). Para pararlo: cancelado.';
comment on column public.difusion_envios.asunto is 'Asunto del correo (una linea).';
comment on column public.difusion_envios.html is 'Cuerpo en HTML (solo el contenido: parrafos, enlaces, negritas). La funcion lo mete en la plantilla de BEEF y anade el pie legal y el enlace de baja.';
comment on column public.difusion_envios.texto is 'El mismo contenido en texto plano (para clientes de correo sin HTML). El pie legal se anade solo.';
comment on column public.difusion_envios.estado is 'borrador (no hace nada) · prueba (se envia solo a launch.beefapp@gmail.com con [PRUEBA] y vuelve a borrador) · enviar (empieza el envio) · enviando (en curso) · enviado (terminado) · cancelado (parado).';
comment on column public.difusion_envios.enviados is 'Correos aceptados por Gmail en este envio.';
comment on column public.difusion_envios.errores is 'Correos que fallaron en este envio (no se reintentan).';
comment on column public.difusion_envios.notas is 'Notas libres. La funcion anota aqui el resultado de la ultima prueba.';

create table if not exists public.difusion_entregas (
  id           bigint generated always as identity primary key,
  envio_id     bigint not null references public.difusion_envios(id) on delete cascade,
  difusion_id  bigint not null references public.difusion(id) on delete cascade,
  status       text not null default 'sending' check (status in ('sending','sent','failed')),
  error        text check (error is null or char_length(error) <= 300),
  sent_at      timestamptz not null default now(),
  constraint difusion_entregas_unica unique (envio_id, difusion_id)
);
create index if not exists difusion_entregas_difusion_idx on public.difusion_entregas (difusion_id);
create index if not exists difusion_entregas_sent_at_idx on public.difusion_entregas (sent_at desc);

comment on table public.difusion_entregas is 'Una fila por envio y contacto: garantiza que nadie recibe el mismo envio dos veces y que un envio cortado sigue donde lo dejo.';
comment on column public.difusion_entregas.status is 'sending = reservado / enviandose · sent = aceptado por Gmail · failed = fallo (ver error; no se reintenta).';

create table if not exists public.difusion_eventos (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  tipo        text not null check (char_length(tipo) <= 40),
  detalle     jsonb not null default '{}'::jsonb
);
create index if not exists difusion_eventos_created_idx on public.difusion_eventos (created_at desc);
comment on table public.difusion_eventos is 'Registro de la tarea automatica (cada 10 min): bajas por respuesta, envios, errores. Solo cuentas, sin direcciones de correo.';

-- email_log: tambien registra la prueba de difusion y la confirmacion de baja (sin direcciones).
alter table public.email_log drop constraint if exists email_log_kind_check;
alter table public.email_log add constraint email_log_kind_check
  check (kind in ('creator','community','investor','difusion_prueba','baja_confirmada'));
alter table public.email_log drop constraint if exists email_log_lead_table_check;
alter table public.email_log add constraint email_log_lead_table_check
  check (lead_table in ('creator_applications','leads_community','leads_investors','difusion','difusion_envios'));
comment on column public.email_log.status is 'sent = enviado a Gmail; failed = error al firmar enlaces o al enviar; skipped = no se envio (email_not_configured = faltan secretos; baja = la direccion esta dada de baja; difusion_unavailable = no se pudo comprobar la lista)';

-- ---------- Seguridad: nada para la web publica ----------
alter table public.difusion enable row level security;
alter table public.difusion_envios enable row level security;
alter table public.difusion_entregas enable row level security;
alter table public.difusion_eventos enable row level security;
revoke all on table public.difusion, public.difusion_envios, public.difusion_entregas, public.difusion_eventos from anon, authenticated;
grant select, insert, update, delete on table public.difusion, public.difusion_envios, public.difusion_entregas, public.difusion_eventos to service_role;

-- ---------- Alta / actualizacion desde los formularios ----------
create or replace function public.difusion_upsert(p_email text, p_origen text, p_opt_in boolean, p_consent_version text, p_at timestamptz default now())
returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  e text := lower(btrim(p_email));
  r public.difusion;
  nuevo boolean := false;
begin
  if e is null or char_length(e) < 6 or position('@' in e) = 0 then raise exception 'difusion_email_invalido'; end if;
  if p_origen not in ('creator','community','investor') then raise exception 'difusion_origen_invalido'; end if;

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
      -- Nunca se reactiva solo. Solo se anota el formulario de origen.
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

-- Baja por enlace (token) o por respuesta (correo). Devuelve 'ok' | 'ya' | 'invalido'.
create or replace function public.difusion_baja_token(p_token uuid)
returns text
language plpgsql security definer set search_path = public as $$
declare r public.difusion;
begin
  select * into r from public.difusion where unsubscribe_token = p_token for update;
  if not found then return 'invalido'; end if;
  if r.status = 'baja' then return 'ya'; end if;
  update public.difusion set status = 'baja', baja_at = now(), baja_via = 'enlace' where id = r.id;
  return 'ok';
end $$;

-- Busca la direccion exacta y, si no existe, la misma sin +etiqueta. Devuelve {id, result}.
create or replace function public.difusion_baja_email(p_email text, p_via text default 'respuesta')
returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  e text := lower(btrim(p_email));
  base text;
  r public.difusion;
begin
  if p_via not in ('respuesta','enlace','manual') then raise exception 'difusion_via_invalida'; end if;
  select * into r from public.difusion where email = e for update;
  if not found and position('+' in split_part(e, '@', 1)) > 0 then
    base := split_part(split_part(e, '@', 1), '+', 1) || '@' || split_part(e, '@', 2);
    select * into r from public.difusion where email = base for update;
  end if;
  if not found then return jsonb_build_object('result', 'desconocido'); end if;
  if r.status = 'baja' then return jsonb_build_object('result', 'ya', 'id', r.id); end if;
  update public.difusion set status = 'baja', baja_at = now(), baja_via = p_via where id = r.id;
  return jsonb_build_object('result', 'ok', 'id', r.id, 'email', r.email);
end $$;

-- Reserva (atomica) hasta p_limit contactos para un envio. Solo activos con consentimiento y sin entrega previa.
create or replace function public.difusion_reservar(p_envio bigint, p_limit integer)
returns table (difusion_id bigint, email text, token uuid)
language plpgsql security definer set search_path = public as $$
#variable_conflict use_column
begin
  return query
  with cand as (
    select d.id from public.difusion d
    where d.status = 'activo' and d.consent_marketing
      and not exists (select 1 from public.difusion_entregas x where x.envio_id = p_envio and x.difusion_id = d.id)
    order by d.id
    limit greatest(0, least(p_limit, 100))
    for update skip locked
  ), ins as (
    insert into public.difusion_entregas (envio_id, difusion_id, status)
    select p_envio, c.id, 'sending' from cand c
    on conflict on constraint difusion_entregas_unica do nothing
    returning difusion_entregas.difusion_id
  )
  select d.id, d.email, d.unsubscribe_token from ins join public.difusion d on d.id = ins.difusion_id;
end $$;

-- Comprueba el secreto de la tarea programada (guardado en Vault). Solo la clave de servicio puede llamarla.
create or replace function public.difusion_cron_ok(p_secret text)
returns boolean
language sql security definer set search_path = public, vault as $$
  select coalesce(p_secret is not null and length(p_secret) >= 32 and exists (
    select 1 from vault.decrypted_secrets where name = 'difusion_cron_secret' and decrypted_secret = p_secret), false);
$$;

revoke all on function public.difusion_upsert(text, text, boolean, text, timestamptz) from public, anon, authenticated;
revoke all on function public.difusion_baja_token(uuid) from public, anon, authenticated;
revoke all on function public.difusion_baja_email(text, text) from public, anon, authenticated;
revoke all on function public.difusion_reservar(bigint, integer) from public, anon, authenticated;
revoke all on function public.difusion_cron_ok(text) from public, anon, authenticated;
revoke all on function public.difusion_touch() from public, anon, authenticated;
grant execute on function public.difusion_upsert(text, text, boolean, text, timestamptz) to service_role;
grant execute on function public.difusion_baja_token(uuid) to service_role;
grant execute on function public.difusion_baja_email(text, text) to service_role;
grant execute on function public.difusion_reservar(bigint, integer) to service_role;
grant execute on function public.difusion_cron_ok(text) to service_role;

-- ---------- Resumen para el propietario ----------
create or replace view public.difusion_resumen with (security_invoker = true) as
  select 'estado'::text as grupo, status as valor, count(*) as total from public.difusion group by status
  union all
  select 'consentimiento', case when consent_marketing then 'si' else 'no' end, count(*) from public.difusion group by consent_marketing
  union all
  select 'origen', o, count(*) from public.difusion, unnest(origen) o group by o
  union all
  select 'baja_via', baja_via, count(*) from public.difusion where status = 'baja' group by baja_via
  union all
  select 'recibiran_difusion', 'activo y con consentimiento', count(*) from public.difusion where status = 'activo' and consent_marketing;
comment on view public.difusion_resumen is 'Resumen de la lista: cuantos por estado, consentimiento, formulario de origen y via de baja, y cuantos recibirian hoy un envio.';
revoke all on public.difusion_resumen from anon, authenticated;
grant select on public.difusion_resumen to service_role;

-- ---------- Relleno inicial desde los tres formularios (por orden de llegada) ----------
do $$
declare x record;
begin
  for x in
    select email, 'creator'::text as origen, marketing_opt_in, consent_version, created_at from public.creator_applications
    union all
    select email, 'community', marketing_opt_in, consent_version, created_at from public.leads_community
    union all
    select email, 'investor', marketing_opt_in, consent_version, created_at from public.leads_investors
    order by created_at
  loop
    perform public.difusion_upsert(x.email, x.origen, x.marketing_opt_in, x.consent_version, x.created_at);
  end loop;
end $$;

-- ---------- Tarea programada: cada 10 minutos llama a la Edge Function «difusion» ----------
-- Secretos en Vault (no estan en este archivo):
--   difusion_cron_secret = 32 bytes aleatorios generados dentro de la base de datos (abajo).
--   difusion_cron_jwt    = clave anon (legacy, JWT) del proyecto, necesaria porque la funcion tiene verify_jwt = true.
--                          Se guarda aparte con: select vault.create_secret('<clave anon>', 'difusion_cron_jwt', '...');
do $$
begin
  if not exists (select 1 from vault.secrets where name = 'difusion_cron_secret') then
    perform vault.create_secret(encode(extensions.gen_random_bytes(32), 'hex'), 'difusion_cron_secret',
      'Secreto que la tarea pg_cron envia a la Edge Function difusion (cabecera x-difusion-secret).');
  end if;
end $$;

select cron.unschedule('difusion-cada-10-min') where exists (select 1 from cron.job where jobname = 'difusion-cada-10-min');
select cron.schedule('difusion-cada-10-min', '*/10 * * * *', $cron$
  select net.http_post(
    url := 'https://smgzkyqilbkrgqbcvpcp.supabase.co/functions/v1/difusion',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'difusion_cron_jwt'),
      'x-difusion-secret', (select decrypted_secret from vault.decrypted_secrets where name = 'difusion_cron_secret')
    ),
    body := '{"origen":"cron"}'::jsonb,
    timeout_milliseconds := 60000
  );
$cron$);

-- ---------- Cierre de cada pasada de un envio (aplicada como migracion difusion_cierre) ----------
-- Recalcula enviados/errores y pasa el envio a 'enviado' cuando no queda nadie pendiente.
create or replace function public.difusion_envio_cerrar(p_envio bigint)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  n_sent int; n_failed int; n_sending int; n_pend int; est text;
begin
  select count(*) filter (where status = 'sent'), count(*) filter (where status = 'failed'), count(*) filter (where status = 'sending')
    into n_sent, n_failed, n_sending from public.difusion_entregas where envio_id = p_envio;
  select count(*) into n_pend from public.difusion d
   where d.status = 'activo' and d.consent_marketing
     and not exists (select 1 from public.difusion_entregas x where x.envio_id = p_envio and x.difusion_id = d.id);
  update public.difusion_envios set enviados = n_sent, errores = n_failed,
    estado = case when estado = 'enviando' and n_pend = 0 and n_sending = 0 then 'enviado' else estado end,
    finished_at = case when estado = 'enviando' and n_pend = 0 and n_sending = 0 then now() else finished_at end
  where id = p_envio returning estado into est;
  return jsonb_build_object('enviados', n_sent, 'errores', n_failed, 'pendientes', n_pend, 'en_curso', n_sending, 'estado', est);
end $$;
revoke all on function public.difusion_envio_cerrar(bigint) from public, anon, authenticated;
grant execute on function public.difusion_envio_cerrar(bigint) to service_role;
