-- BEEF landing · registro de correos automaticos de bienvenida (una fila por intento).
-- Aplicada en Supabase el 14/12/2026 con apply_migration (nombre: email_log). Se guarda aqui como referencia.
-- No guarda direcciones de correo: basta con la tabla y el id del registro (lead_table + lead_id).

create table if not exists public.email_log (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  kind        text   not null check (kind in ('creator', 'community', 'investor')),
  lead_table  text   not null check (lead_table in ('creator_applications', 'leads_community', 'leads_investors')),
  lead_id     bigint,
  status      text   not null check (status in ('sent', 'failed', 'skipped')),
  error       text   check (error is null or char_length(error) <= 300)
);

comment on table public.email_log is 'Correos automaticos de la landing (bienvenida). Una fila por intento. Sin direcciones de correo.';
comment on column public.email_log.status is 'sent = enviado a Gmail; failed = error al firmar enlaces o al enviar; skipped = faltan los secretos GMAIL_USER / GMAIL_APP_PASSWORD (email_not_configured)';

create index if not exists email_log_created_at_idx on public.email_log (created_at desc);
create index if not exists email_log_lead_idx on public.email_log (lead_table, lead_id);

-- Solo la funcion (clave de servicio) escribe y lee. Nada para la web publica.
alter table public.email_log enable row level security;
revoke all on table public.email_log from anon, authenticated;
grant select, insert on table public.email_log to service_role;
