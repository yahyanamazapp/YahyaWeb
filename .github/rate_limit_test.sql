\set ON_ERROR_STOP on

-- Тест защиты от флуда: лимиты запросов по IP и по пользователю.

-- Новые пользователи для проверки лимитов (профили создаст триггер).
insert into auth.users (id, raw_user_meta_data) values
  ('55555555-5555-4555-8555-555555555555', '{"nick":"flood1","gender":"m","name":"Flood One"}'),
  ('66666666-6666-4666-8666-666666666666', '{"nick":"flood2","gender":"m","name":"Flood Two"}'),
  ('77777777-7777-4777-8777-777777777777', '{"nick":"flood3","gender":"m","name":"Flood Three"}');

-- IP берётся из последнего адреса X-Forwarded-For, подмена слева не помогает.
begin;
select set_config('request.headers', '{"x-forwarded-for":"1.2.3.4, 198.51.100.50"}', true);
do $$
begin
  if private.social_request_ip() <> '198.51.100.50' then
    raise exception 'wrong client ip parsed: %', private.social_request_ip();
  end if;
end $$;
rollback;

-- Лимит пользователя: не больше 15 записей в минуту.
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', '55555555-5555-4555-8555-555555555555', true);
select set_config('request.headers', '{"x-forwarded-for":"198.51.100.10"}', true);
do $$
declare
  i int;
  blocked boolean := false;
begin
  for i in 1..15 loop
    insert into public.social_posts (author_id, text) values
      ('55555555-5555-4555-8555-555555555555', 'user limit ' || i);
  end loop;
  begin
    insert into public.social_posts (author_id, text) values
      ('55555555-5555-4555-8555-555555555555', 'user limit 16');
  exception
    when sqlstate 'PT429' then blocked := true;
  end;
  if not blocked then
    raise exception 'user rate limit is not enforced';
  end if;
end $$;
rollback;

-- Лимит IP: 40 записей в минуту с одного адреса на всех пользователей.
begin;
set local role authenticated;
select set_config('request.headers', '{"x-forwarded-for":"198.51.100.20"}', true);
select set_config('request.jwt.claim.sub', '55555555-5555-4555-8555-555555555555', true);
insert into public.social_posts (author_id, text)
select '55555555-5555-4555-8555-555555555555', 'ip limit a ' || g from generate_series(1, 15) g;
select set_config('request.jwt.claim.sub', '66666666-6666-4666-8666-666666666666', true);
insert into public.social_posts (author_id, text)
select '66666666-6666-4666-8666-666666666666', 'ip limit b ' || g from generate_series(1, 15) g;
select set_config('request.jwt.claim.sub', '77777777-7777-4777-8777-777777777777', true);
insert into public.social_posts (author_id, text)
select '77777777-7777-4777-8777-777777777777', 'ip limit c ' || g from generate_series(1, 10) g;
do $$
declare
  blocked boolean := false;
begin
  begin
    insert into public.social_posts (author_id, text) values
      ('77777777-7777-4777-8777-777777777777', 'ip limit c 11');
  exception
    when sqlstate 'PT429' then blocked := true;
  end;
  if not blocked then
    raise exception 'ip rate limit is not enforced';
  end if;
end $$;
rollback;

-- Флуд с одного IP не блокирует другие адреса.
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', '55555555-5555-4555-8555-555555555555', true);
select set_config('request.headers', '{"x-forwarded-for":"198.51.100.60"}', true);
do $$
declare
  i int;
begin
  for i in 1..15 loop
    insert into public.social_posts (author_id, text) values
      ('55555555-5555-4555-8555-555555555555', 'other ip ' || i);
  end loop;
end $$;
select set_config('request.jwt.claim.sub', '66666666-6666-4666-8666-666666666666', true);
select set_config('request.headers', '{"x-forwarded-for":"198.51.100.61"}', true);
insert into public.social_posts (author_id, text) values
  ('66666666-6666-4666-8666-666666666666', 'fresh ip');
rollback;

select 'ALL RATE LIMIT TESTS PASSED' as result;
