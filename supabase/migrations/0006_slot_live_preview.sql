-- Run after 0005. Adds a per-slot choice between a still image and a live embedded website in the homepage card.

alter table public.slots add column if not exists preview_mode text not null default 'image' check (preview_mode in ('image','live'));

-- New column goes last so the view can be replaced in place.
create or replace view public.public_slots as
select
  id,
  status,
  case when status = 'completed' and public_visible then client_name end as client_name,
  case when status = 'completed' and public_visible then category end as category,
  case when status = 'completed' and public_visible then site_url end as site_url,
  case when status = 'completed' and public_visible then preview_image end as preview_image,
  case when status = 'completed' and public_visible then description end as description,
  case when status = 'completed' and public_visible then services end as services,
  case when status = 'completed' and public_visible then review_quote end as review_quote,
  case when status = 'completed' and public_visible then review_author end as review_author,
  case when status = 'completed' and public_visible then case_study_href end as case_study_href,
  case when status = 'completed' and public_visible then preview_mode end as preview_mode
from public.slots;
