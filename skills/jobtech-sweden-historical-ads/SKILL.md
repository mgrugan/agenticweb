# JobTech Sweden Historical Job Ads

Swedish job ads back to 2016: search by keyword to see how many ads matched, for tracking demand for a role or skill over time.

- **Category:** business
- **Website:** https://historical.api.jobtechdev.se/
- **API:** https://historical.api.jobtechdev.se
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search past Swedish job ads and count the matches

`business.jobtech_sweden_histo_jobs.search` · `GET /search` · passed 3/3 live tests, ~435 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"konsult"` |
| `limit` | no | integer | `2` |

Example:

```json
{
  "action": "business.jobtech_sweden_histo_jobs.search",
  "inputs": {
    "q": "konsult",
    "limit": 2
  }
}
```

## Site map

Crawled 1 page(s) on https://historical.api.jobtechdev.se.

