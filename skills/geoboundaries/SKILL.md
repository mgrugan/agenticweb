# geoBoundaries

Get open map boundary files for any country and its regions, with download links, for map work in geography.

- **Category:** places
- **Website:** https://www.geoboundaries.org/api.html
- **API:** https://www.geoboundaries.org
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get the boundary files of a country at a chosen level

`places.geoboundaries_maps.get` · `GET /api/current/gbOpen/{iso3}/{level}/` · passed 3/3 live tests, ~256 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `iso3` | yes | string | `"KEN"` |
| `level` | yes | string | `"ADM0"` |

Example:

```json
{
  "action": "places.geoboundaries_maps.get",
  "inputs": {
    "iso3": "KEN",
    "level": "ADM0"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.geoboundaries.org.
Forms found: 3 (1 search).

