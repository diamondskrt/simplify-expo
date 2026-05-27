create table public.users (
  id uuid primary key
    references auth.users(id)
    on delete cascade,

  email public.citext not null,

  first_name text,
  last_name text,
  avatar_url text,

  roles text[] not null
    default array['user']::text[],

  created_at timestamptz not null
    default timezone('utc', now()),

  updated_at timestamptz not null
    default timezone('utc', now())
);

create index idx_users_email_trgm
on public.users
using gin (email public.gin_trgm_ops);

create index idx_users_first_name_trgm
on public.users
using gin (first_name public.gin_trgm_ops);

create index idx_users_last_name_trgm
on public.users
using gin (last_name public.gin_trgm_ops);

alter table public.users
enable row level security;

alter table public.users
add constraint users_valid_first_name
check (
  first_name is null
  or (
    char_length(trim(first_name)) >= 3
    and char_length(first_name) <= 15
  )
);

alter table public.users
add constraint users_valid_last_name
check (
  last_name is null
  or (
    char_length(trim(last_name)) >= 3
    and char_length(last_name) <= 15
  )
);

alter table public.users
add constraint users_valid_roles
check (
  roles <@ array['user', 'admin']::text[]
  and array_length(roles, 1) > 0
);

create policy "Enable read access for all users"
on public.users
for select
using (true);

create policy "Users can update own profile"
on public.users
for update
to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

create policy "Users can delete own profile"
on public.users
for delete
to authenticated
using (auth.uid() = id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as
$$
begin
  insert into public.users (
    id,
    email
  )
  values (
    new.id,
    new.email
  );

  return new;
end;
$$;

create trigger on_auth_user_created
after insert
on auth.users
for each row
execute function public.handle_new_user();

create trigger user_handle_updated_at
before update
on public.users
for each row
execute function public.handle_updated_at_column();

create or replace function public.validate_user_params(
  p_first_name text,
  p_last_name text,
  p_avatar_url text
)
returns void
language plpgsql
as
$$
begin
  if p_first_name is null then
    raise exception 'first name is required';
  end if;

  if length(trim(p_first_name)) < 3
    or length(trim(p_first_name)) > 15 then
    raise exception 'first name must be between 3 and 15 characters';
  end if;

  if p_last_name is not null then
    if length(trim(p_last_name)) < 3
      or length(trim(p_last_name)) > 15 then
      raise exception 'last name must be between 3 and 15 characters';
    end if;
  end if;

  if p_avatar_url is not null
    and length(trim(p_avatar_url)) > 0 then

    if not (
      p_avatar_url ~* '^(https?://|/images/).+$'
    ) then
      raise exception 'invalid avatar url';
    end if;
  end if;
end;
$$;

create or replace function public.update_user(
  p_first_name text default null,
  p_last_name text default null,
  p_avatar_url text default null
)
returns public.users
language plpgsql
security definer
set search_path = public
as
$$
declare
  v_user_id uuid;

  v_old_user public.users;
  v_updated_user public.users;

  v_first_name text;
  v_last_name text;
  v_avatar_url text;
begin
  v_user_id := auth.uid();

  if v_user_id is null then
    raise exception 'not authenticated';
  end if;

  select *
  into v_old_user
  from public.users
  where id = v_user_id;

  if not found then
    raise exception 'user not found';
  end if;

  v_first_name := coalesce(
    p_first_name,
    v_old_user.first_name
  );

  v_last_name := coalesce(
    p_last_name,
    v_old_user.last_name
  );

  v_avatar_url := coalesce(
    p_avatar_url,
    v_old_user.avatar_url
  );

  perform public.validate_user_params(
    v_first_name,
    v_last_name,
    v_avatar_url
  );

  update public.users
  set
    first_name = v_first_name,
    last_name = v_last_name,
    avatar_url = v_avatar_url
  where id = v_user_id
  returning *
  into v_updated_user;

  return v_updated_user;
end;
$$;

comment on function public.update_user is
e'@graphql({
  "name": "updateUser",
  "description": "Updates User record in the collection. Returns the updated record."
})';

create or replace function public.user_by_id(
  p_user_id uuid
)
returns public.users
stable
language sql
as
$$
  select *
  from public.users
  where id = p_user_id;
$$;

comment on function public.user_by_id is
e'@graphql({
  "name": "userById",
  "description": "Retrieves User record by ID from the collection."
})';

create or replace function public.users_search(
  p_search_term text
)
returns setof public.users
stable
language sql
as
$$
  select *
  from public.users
  where
    email % p_search_term
    or first_name % p_search_term
    or last_name % p_search_term
    or concat(first_name, ' ', last_name) % p_search_term
  order by
    similarity(email::text, p_search_term) desc,
    similarity(concat(first_name, ' ', last_name), p_search_term) desc,
    similarity(first_name, p_search_term) desc,
    similarity(last_name, p_search_term) desc
  limit 50;
$$;

comment on function public.users_search is
e'@graphql({
  "name": "usersSearch",
  "description": "Searches for User records in the collection."
})';

grant select
on public.users
to anon;

grant select, update, delete
on public.users
to authenticated;

grant all
on public.users
to service_role;

grant execute on function public.update_user(
  text,
  text,
  text
)
to authenticated;

grant execute on function public.user_by_id(
  uuid
)
to authenticated;

grant execute on function public.users_search(
  text
)
to authenticated;