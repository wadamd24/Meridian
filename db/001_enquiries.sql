-- Meridian enquiries. Stored only: nothing is sent to anyone from this table.
-- Apply once to the database behind DATABASE_URL.

create schema if not exists meridian;

create table if not exists meridian.enquiries (
  id            bigserial primary key,
  created_at    timestamptz not null default now(),
  name          text not null check (char_length(name) between 1 and 120),
  business      text not null default '' check (char_length(business) <= 160),
  need          text not null check (char_length(need) between 1 and 2000),
  contact_method text not null check (contact_method in ('whatsapp', 'email')),
  contact_value text not null check (char_length(contact_value) between 3 and 160)
);
