# Jobicy

Latest remote job listings by skill, industry or region.

- **Category:** data
- **Website:** https://jobicy.com/jobs-rss-feed
- **API:** https://jobicy.com
- **robots.txt:** 43 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Remote jobs matching a keyword

`data.jobicy_remote_jobs_jobs.list` · `GET /api/jobs` · passed 3/3 live tests, ~86 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `tag` | no | string |  |
| `count` | no | integer | `5` |
| `geo` | no | string |  |

Example:

```json
{
  "action": "data.jobicy_remote_jobs_jobs.list",
  "inputs": {
    "count": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://jobicy.com.
Forms found: 7 (6 search).
Publishes llms.txt.

