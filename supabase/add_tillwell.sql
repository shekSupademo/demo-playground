-- Run once on a project created from an earlier demo_apps.sql, to add Tillwell.
alter table public.demo_apps drop constraint demo_apps_id_check;

alter table public.demo_apps
  add constraint demo_apps_id_check check (
    id in ('plano', 'pipeline', 'shopline', 'filebox', 'tripway', 'peoplehub', 'metricly', 'mailbird', 'notely', 'corvid',
    'namegame', 'idtrap', 'wrongturn', 'harbor', 'tallyroom', 'loomboard', 'tillwell')
  );

insert into public.demo_apps (id) values ('tillwell') on conflict (id) do nothing;
