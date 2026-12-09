# Ashby Company Job Boards

See every open job at a company that hires through Ashby, with department, team, location and whether it is remote.

- **Category:** business
- **Website:** https://developers.ashbyhq.com/docs/public-job-posting-api
- **API:** https://api.ashbyhq.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### All open jobs at a company

`business.ashby_job_boards_jobs.get` · `GET /posting-api/job-board/{company}` · passed 3/3 live tests, ~23 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `company` | yes | string | `"linear"` |

Example:

```json
{
  "action": "business.ashby_job_boards_jobs.get",
  "inputs": {
    "company": "linear"
  }
}
```

## Site map

Crawled 3 page(s) on https://developers.ashbyhq.com.
Publishes llms.txt.

