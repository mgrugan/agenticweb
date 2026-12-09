# Atlas of Living Australia

Search Australia's national biodiversity database for any species by common or scientific name.

- **Category:** science
- **Website:** https://docs.ala.org.au
- **API:** https://api.ala.org.au
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Australian species

`science.au_atlas_of_living_a_biodiversity.search` · `GET /species/search` · passed 3/3 live tests, ~295 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"koala"` |
| `pageSize` | yes | integer | `5` |

Example:

```json
{
  "action": "science.au_atlas_of_living_a_biodiversity.search",
  "inputs": {
    "q": "koala",
    "pageSize": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.ala.org.au.
Forms found: 1 (0 search).

