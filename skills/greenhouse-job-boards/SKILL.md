# Greenhouse Company Job Boards

See every open job at a company that hires through Greenhouse, by department and location, as a signal of where the company is investing.

- **Category:** business
- **Website:** https://developers.greenhouse.io/job-board.html
- **API:** https://boards-api.greenhouse.io
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### All open jobs at a company with location and last update

`business.greenhouse_job_board_jobs.get` · `GET /v1/boards/{company}/jobs` · passed 3/3 live tests, ~108 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `company` | yes | string | `"airbnb"` |

Example:

```json
{
  "action": "business.greenhouse_job_board_jobs.get",
  "inputs": {
    "company": "airbnb"
  }
}
```

### A company's departments with the open jobs in each

`business.greenhouse_job_board_jobs2.get` · `GET /v1/boards/{company}/departments` · passed 3/3 live tests, ~106 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `company` | yes | string | `"airbnb"` |

Example:

```json
{
  "action": "business.greenhouse_job_board_jobs2.get",
  "inputs": {
    "company": "airbnb"
  }
}
```

## Site map

Crawled 1 page(s) on https://developers.greenhouse.io.

