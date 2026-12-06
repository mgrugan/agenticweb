# NSW Parliament Hansard

Sitting days of the New South Wales Parliament with links to each day's debates.

- **Category:** government
- **Website:** https://www.parliament.nsw.gov.au/hansard/Pages/Hansard-API.aspx
- **API:** https://api.parliament.nsw.gov.au
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List sitting days in a year

`government.au_nsw_parliament_ha_parliament.get` · `GET /api/hansard/search/year/{year}` · passed 3/3 live tests, ~455 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `year` | yes | string | `"2024"` |

Example:

```json
{
  "action": "government.au_nsw_parliament_ha_parliament.get",
  "inputs": {
    "year": "2024"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.parliament.nsw.gov.au.

