-- Run after 0001_applications.sql.
-- The website reads slot status on the server with the secret key, so the public API
-- does not need to see slots at all. Views bypass row level security by default, so we
-- remove all public access to public_slots and keep it for the server only.

revoke all on public.public_slots from anon, authenticated;
grant select on public.public_slots to service_role;
