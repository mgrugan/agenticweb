# Lever Company Job Postings

See the open jobs at a company that hires through Lever, with team, location and full description.

- **Category:** business
- **Website:** https://github.com/lever/postings-api
- **API:** https://api.lever.co
- **robots.txt:** 1 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Open jobs at a company

`business.lever_job_postings_jobs.get` · `GET /v0/postings/{company}` · passed 3/3 live tests, ~2507 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `company` | yes | string | `"spotify"` |
| `mode` | yes | string | `"json"` |
| `limit` | no | integer | `5` |
| `skip` | no | integer |  |
| `team` | no | string |  |

Example:

```json
{
  "action": "business.lever_job_postings_jobs.get",
  "inputs": {
    "company": "spotify",
    "mode": "json",
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://github.com.
Forms found: 3 (0 search).
OpenSearch: https://github.com/opensearch.xml
Publishes llms.txt.

