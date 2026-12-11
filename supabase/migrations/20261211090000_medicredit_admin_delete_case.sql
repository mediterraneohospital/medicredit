create or replace function public.mc_delete_case(p_id uuid, p_version bigint)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.mc_members where user_id = auth.uid() and active and role = 'admin') then
    raise exception 'Η διαγραφή επιτρέπεται μόνο σε διαχειριστή.';
  end if;
  delete from public.mc_cases where id = p_id and version = p_version;
  if not found then
    raise exception 'Το περιστατικό έχει αλλάξει ή διαγραφεί. Κλείστε τη φόρμα και ανανεώστε τη σελίδα.';
  end if;
end;
$$;
revoke all on function public.mc_delete_case(uuid,bigint) from public, anon;
grant execute on function public.mc_delete_case(uuid,bigint) to authenticated;
