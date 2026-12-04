# Australian Research Council Grants

Search grants awarded by the Australian Research Council: project summary, lead investigator, administering university, scheme and funding amount.

- **Category:** science
- **Website:** https://dataportal.arc.gov.au/NCGP/API/Documentation
- **API:** https://dataportal.arc.gov.au
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search ARC grants by keyword

`science.australian_research_grants.list` · `GET /NCGP/API/grants` · passed 3/3 live tests, ~1283 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `filter` | yes | string | `"hydrogen"` |

Example:

```json
{
  "action": "science.australian_research_grants.list",
  "inputs": {
    "filter": "hydrogen"
  }
}
```

## Site map

Crawled 1 page(s) on https://dataportal.arc.gov.au.

