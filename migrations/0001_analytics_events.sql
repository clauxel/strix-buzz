create table if not exists analytics_events (
  id integer primary key autoincrement,
  event text not null,
  path text not null,
  plan_id text,
  billing text,
  source text,
  created_at text not null
);
