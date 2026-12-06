# IRENA Renewable Energy Statistics

Search the International Renewable Energy Agency's statistics tables on renewable capacity, generation and investment by country.

- **Category:** science
- **Website:** https://pxweb.irena.org/pxweb/en/IRENASTAT
- **API:** https://pxweb.irena.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search renewable energy statistics tables

`science.irena_irenastat_statistics.search` · `GET /api/v1/en/IRENASTAT` · passed 3/3 live tests, ~293 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"solar"` |

Example:

```json
{
  "action": "science.irena_irenastat_statistics.search",
  "inputs": {
    "query": "solar"
  }
}
```

## Site map

Crawled 3 page(s) on https://pxweb.irena.org.
Forms found: 3 (0 search).

