# NWO Dutch Research Council Projects

Research projects funded by the Dutch Research Council (NWO): title, summary, funding scheme, dates, lead organisation and team.

- **Category:** science
- **Website:** https://data.nwo.nl/en/how-to-use-the-nwopen-api
- **API:** https://nwopen-api.nwo.nl
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search NWO-funded projects by title or organisation

`science.nwo_dutch_research_p_grants.list` · `GET /NWOpen-API/api/Projects` · passed 3/3 live tests, ~438 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `title` | no | string |  |
| `per_page` | no | integer | `3` |

Example:

```json
{
  "action": "science.nwo_dutch_research_p_grants.list",
  "inputs": {
    "per_page": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://data.nwo.nl.
Forms found: 7 (0 search).

