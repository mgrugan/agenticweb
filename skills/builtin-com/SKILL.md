# Tech Job Search Assistant | Built In

Search for jobs from Built In using title, location, and work preferences.

- **Category:** web
- **Website:** https://builtin.com
- **API:** https://api.builtin.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search jobs by title and location

`web.builtin_jobs.search` · `GET /agentapi/jobs` · passed 3/3 live tests, ~1087 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `city` | no | string |  |
| `state` | no | string |  |
| `country` | no | string |  |
| `remotePreferences` | no | string (1, 2, 3) |  |

Example:

```json
{
  "action": "web.builtin_jobs.search",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://builtin.com.

