\set ON_ERROR_STOP on

-- Тестовые пользователи: Алиса, Боб, Кэрол, Дэн.
insert into auth.users (id, raw_user_meta_data) values
  ('11111111-1111-4111-8111-111111111111', '{"nick":"alice","gender":"f","name":"Alice"}'),
  ('22222222-2222-4222-8222-222222222222', '{"nick":"bob","gender":"m","name":"Bob"}'),
  ('33333333-3333-4333-8333-333333333333', '{"nick":"carol","gender":"f","name":"Carol"}'),
  ('44444444-4444-4444-8444-444444444444', '{"nick":"dave","gender":"m","name":"Dave"}');

do $$
begin
  if (select count(*) from public.social_profiles) <> 4 then
    raise exception 'profiles trigger failed';
  end if;
  if not (select is_admin from public.social_profiles where nick = 'alice') then
    raise exception 'first user should become admin';
  end if;
end $$;

-- Алиса создаёт группу и добавляет Боба.
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-4111-8111-111111111111', true);
insert into public.social_posts (id, author_id, text) values
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '11111111-1111-4111-8111-111111111111', '[[group]]{"n":"Test"}');
insert into public.social_comments (post_id, author_id, text) values
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '11111111-1111-4111-8111-111111111111',
   '[[gmember]]22222222-2222-4222-8222-222222222222');
commit;

-- Боб — участник: пишет сообщение, но не может сам добавлять участников.
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', '22222222-2222-4222-8222-222222222222', true);
insert into public.social_comments (post_id, author_id, text) values
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '22222222-2222-4222-8222-222222222222', '[[gmsg]]hello');
do $$
declare
  seen int;
begin
  select count(*) into seen from public.social_comments
   where post_id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
  if seen < 2 then
    raise exception 'member cannot read group comments: %', seen;
  end if;
  begin
    insert into public.social_comments (post_id, author_id, text) values
      ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '22222222-2222-4222-8222-222222222222',
       '[[gmember]]33333333-3333-4333-8333-333333333333');
    raise exception 'member added another member';
  exception
    when insufficient_privilege then null;
  end;
end $$;
commit;

-- Кэрол — посторонняя: не видит группу и её сообщения, не может писать и вступать сама.
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', '33333333-3333-4333-8333-333333333333', true);
do $$
declare
  posts int;
  comments int;
begin
  select count(*) into posts from public.social_posts where id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
  select count(*) into comments from public.social_comments where post_id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
  if posts <> 0 or comments <> 0 then
    raise exception 'outsider sees group: posts=%, comments=%', posts, comments;
  end if;
  begin
    insert into public.social_comments (post_id, author_id, text) values
      ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '33333333-3333-4333-8333-333333333333', '[[gmsg]]intrusion');
    raise exception 'outsider wrote to group';
  exception
    when insufficient_privilege then null;
  end;
  begin
    insert into public.social_comments (post_id, author_id, text) values
      ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '33333333-3333-4333-8333-333333333333',
       '[[gmember]]33333333-3333-4333-8333-333333333333');
    raise exception 'outsider joined group by marker';
  exception
    when insufficient_privilege then null;
  end;
end $$;
rollback;

-- Алиса добавляет Кэрол, после чего Кэрол читает и пишет в группу.
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-4111-8111-111111111111', true);
insert into public.social_comments (post_id, author_id, text) values
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '11111111-1111-4111-8111-111111111111',
   '[[gmember]]33333333-3333-4333-8333-333333333333');
commit;

begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', '33333333-3333-4333-8333-333333333333', true);
insert into public.social_comments (post_id, author_id, text) values
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '33333333-3333-4333-8333-333333333333', '[[gmsg]]hi all');
do $$
declare
  seen int;
begin
  select count(*) into seen from public.social_comments
   where post_id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
  if seen < 4 then
    raise exception 'added member cannot read group: %', seen;
  end if;
end $$;
rollback;

-- Сам себе админ: обычный пользователь не может менять роли, админ — может.
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', '33333333-3333-4333-8333-333333333333', true);
do $$
declare
  blocked boolean := false;
begin
  begin
    update public.social_profiles set is_admin = true
     where id = '33333333-3333-4333-8333-333333333333';
  exception
    when others then
      if sqlerrm like '%Менять роли%' then blocked := true; else raise; end if;
  end;
  if not blocked then
    raise exception 'user promoted self to admin';
  end if;
  update public.social_profiles set name = 'Carol 2'
   where id = '33333333-3333-4333-8333-333333333333';
  if (select name from public.social_profiles where id = '33333333-3333-4333-8333-333333333333') <> 'Carol 2' then
    raise exception 'user cannot edit own profile';
  end if;
end $$;
rollback;

begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-4111-8111-111111111111', true);
update public.social_profiles set is_moderator = true
 where id = '33333333-3333-4333-8333-333333333333';
do $$
begin
  if not (select is_moderator from public.social_profiles where id = '33333333-3333-4333-8333-333333333333') then
    raise exception 'admin cannot change roles';
  end if;
end $$;
rollback;

-- Истории: обычная видна подписчикам, «для близких» — только из списка.
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-4111-8111-111111111111', true);
insert into public.social_posts (id, author_id, text) values
  ('bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', '11111111-1111-4111-8111-111111111111', '[[story]]open');
insert into public.social_posts (id, author_id, text) values
  ('cccccccc-cccc-4ccc-8ccc-cccccccccccc', '11111111-1111-4111-8111-111111111111',
   '[[story]]secret' || E'\n[[close:22222222-2222-4222-8222-222222222222]]');
insert into public.social_posts (id, author_id, text) values
  ('dddddddd-dddd-4ddd-8ddd-dddddddddddd', '11111111-1111-4111-8111-111111111111', 'plain post');
commit;

begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', '22222222-2222-4222-8222-222222222222', true);
insert into public.social_follows (follower_id, following_id, status)
values ('22222222-2222-4222-8222-222222222222', '11111111-1111-4111-8111-111111111111', 'accepted');
commit;

begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', '33333333-3333-4333-8333-333333333333', true);
insert into public.social_follows (follower_id, following_id, status)
values ('33333333-3333-4333-8333-333333333333', '11111111-1111-4111-8111-111111111111', 'accepted');
commit;

-- Боб (подписчик и близкий друг) видит обе истории и обычную запись.
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', '22222222-2222-4222-8222-222222222222', true);
do $$
declare
  stories int;
  plain int;
begin
  select count(*) into stories from public.social_posts
   where text like '[[story]]%' and author_id = '11111111-1111-4111-8111-111111111111';
  select count(*) into plain from public.social_posts where id = 'dddddddd-dddd-4ddd-8ddd-dddddddddddd';
  if stories <> 2 or plain <> 1 then
    raise exception 'close friend should see both stories and post: stories=%, plain=%', stories, plain;
  end if;
end $$;
rollback;

-- Кэрол (подписчик, но не близкий друг) видит только открытую историю.
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', '33333333-3333-4333-8333-333333333333', true);
do $$
declare
  close_seen int;
  open_seen int;
begin
  select count(*) into close_seen from public.social_posts where id = 'cccccccc-cccc-4ccc-8ccc-cccccccccccc';
  select count(*) into open_seen from public.social_posts where id = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
  if close_seen <> 0 or open_seen <> 1 then
    raise exception 'follower story visibility broken: close=%, open=%', close_seen, open_seen;
  end if;
end $$;
rollback;

-- Дэн (не подписчик) не видит историй, но видит обычную запись.
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub', '44444444-4444-4444-8444-444444444444', true);
do $$
declare
  stories int;
  plain int;
begin
  select count(*) into stories from public.social_posts
   where text like '[[story]]%' and author_id = '11111111-1111-4111-8111-111111111111';
  select count(*) into plain from public.social_posts where id = 'dddddddd-dddd-4ddd-8ddd-dddddddddddd';
  if stories <> 0 or plain <> 1 then
    raise exception 'stranger story visibility broken: stories=%, plain=%', stories, plain;
  end if;
end $$;
rollback;

select 'ALL RLS TESTS PASSED' as result;
