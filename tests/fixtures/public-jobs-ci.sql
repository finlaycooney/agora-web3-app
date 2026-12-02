-- CI-only stand-in for the public job listing, used by the Lighthouse and
-- link-check workflow (.github/workflows/lighthouse.yml). It recreates just
-- the surface the public site reads (role app_intake, app.list_public_jobs_v1)
-- with synthetic jobs, in a throwaway Postgres service container. It is
-- never applied to a real database and is not a migration.
create role app_intake;
create schema app;
grant usage on schema app to app_intake;

create function app.list_public_jobs_v1() returns jsonb language sql as $fixture$
select '{"jobs":[
  {"slug":"job-1a2b3c4d-5e6f-4a1b-8c2d-0123456789ab","title":"Senior Rust Engineer",
   "employmentType":"full_time","workplaceMode":"remote","locations":[],"remoteRegions":["UK & Ireland"],
   "compensation":{"min":"150000.00","max":"200000.00","currency":"GBP","payPeriod":"year"},
   "company":{"name":"Stealth company","description":"A Series B perpetuals exchange"},
   "descriptionText":"This is a 100% remote role open to candidates in the UK and Ireland.",
   "descriptionDocument":{"type":"doc","content":[
     {"type":"paragraph","content":[{"type":"text","text":"This is a 100% remote role open to candidates in the UK and Ireland."}]},
     {"type":"heading","attrs":{"level":2},"content":[{"type":"text","text":"What you will do"}]},
     {"type":"bulletList","content":[
       {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Build low-latency matching engine components in Rust."}]}]},
       {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Own risk engine performance."}]}]}]}]},
   "publishedAt":"2026-11-20T10:00:00.000Z","applicationOpen":true},
  {"slug":"job-2b3c4d5e-6f70-4a1b-8c2d-0123456789ab","title":"Quant Researcher",
   "employmentType":"full_time","workplaceMode":"onsite","locations":["London"],"remoteRegions":[],
   "compensation":{"min":null,"max":null,"currency":null,"payPeriod":null},
   "company":{"name":"Stealth company","description":"A crypto market maker"},
   "descriptionText":"Research alpha signals for crypto market making in our London office.",
   "descriptionDocument":null,"publishedAt":"2026-11-25T09:00:00.000Z","applicationOpen":true},
  {"slug":"job-4d5e6f70-8192-4a1b-8c2d-0123456789ab","title":"Solidity Engineer",
   "employmentType":"contract","workplaceMode":"hybrid","locations":["Berlin"],"remoteRegions":[],
   "compensation":{"min":null,"max":null,"currency":null,"payPeriod":null},
   "company":{"name":"Stealth company","description":"A DeFi protocol"},
   "descriptionText":"Closed role.","descriptionDocument":null,
   "publishedAt":"2026-10-01T09:00:00.000Z","applicationOpen":false}
]}'::jsonb
$fixture$;

grant execute on function app.list_public_jobs_v1() to app_intake;
