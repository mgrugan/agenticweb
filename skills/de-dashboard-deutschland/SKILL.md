# Dashboard Deutschland (Destatis)

Get the list of economic indicator tiles on the German statistics office's national dashboard.

- **Category:** data
- **Website:** https://www.dashboard-deutschland.de/
- **API:** https://www.dashboard-deutschland.de
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Indicators shown on a dashboard

`data.de_dashboard_deutsch_germany.get` · `GET /api/dashboard/get` · passed 3/3 live tests, ~1581 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"dashboard_d_wirtschaft"` |

Example:

```json
{
  "action": "data.de_dashboard_deutsch_germany.get",
  "inputs": {
    "id": "dashboard_d_wirtschaft"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.dashboard-deutschland.de.

