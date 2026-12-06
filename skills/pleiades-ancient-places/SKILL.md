# Pleiades (gazetteer of ancient places)

Get the names, location, time periods and references for places of the ancient Greek, Roman and Near Eastern world.

- **Category:** education
- **Website:** https://pleiades.stoa.org/help/api
- **API:** https://pleiades.stoa.org
- **robots.txt:** 9 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get one ancient place

`education.pleiades_ancient_pla_history.get` · `GET /places/{id}/json` · passed 3/3 live tests, ~333 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `423025` |

Example:

```json
{
  "action": "education.pleiades_ancient_pla_history.get",
  "inputs": {
    "id": 423025
  }
}
```

## Site map

Crawled 3 page(s) on https://pleiades.stoa.org.
Forms found: 3 (0 search).

