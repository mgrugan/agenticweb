# JobTech Sweden Job Ads

All job ads currently published by the Swedish Public Employment Service: search by keyword to count openings and see employer, location, occupation and requirements.

- **Category:** business
- **Website:** https://jobsearch.api.jobtechdev.se/
- **API:** https://jobsearch.api.jobtechdev.se
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search current Swedish job ads and count the matches

`business.jobtech_sweden_job_a_jobs.search` · `GET /search` · passed 3/3 live tests, ~305 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"konsult"` |
| `limit` | no | integer | `2` |

Example:

```json
{
  "action": "business.jobtech_sweden_job_a_jobs.search",
  "inputs": {
    "q": "konsult",
    "limit": 2
  }
}
```

### Suggest occupations, skills and places as you type, with ad counts

`business.jobtech_sweden_job_a_jobs2.search` · `GET /complete` · passed 3/3 live tests, ~204 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"konsu"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "business.jobtech_sweden_job_a_jobs2.search",
  "inputs": {
    "q": "konsu",
    "limit": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://jobsearch.api.jobtechdev.se.

