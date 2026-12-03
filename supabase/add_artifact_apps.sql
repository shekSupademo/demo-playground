-- Run once on a project created from an earlier demo_apps.sql, to add the six auto-update test apps.
alter table public.demo_apps
  drop constraint demo_apps_id_check,
  drop constraint demo_apps_variant_check;

alter table public.demo_apps
  add constraint demo_apps_id_check check (
    id in ('plano', 'pipeline', 'shopline', 'filebox', 'tripway', 'peoplehub', 'metricly', 'mailbird', 'notely', 'corvid',
    'namegame', 'idtrap', 'wrongturn', 'harbor', 'tallyroom', 'loomboard')
  ),
  add constraint demo_apps_variant_check check (variant in ('baseline', 'variant', 'level1', 'level2', 'level3'));

insert into public.demo_apps (id)
values ('namegame'), ('idtrap'), ('wrongturn'), ('harbor'), ('tallyroom'), ('loomboard')
on conflict (id) do nothing;
