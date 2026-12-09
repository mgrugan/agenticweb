# OBIS (Ocean Biodiversity Information System)

Find where marine species have been recorded around the world, with dates, depths and coordinates.

- **Category:** science
- **Website:** https://api.obis.org
- **API:** https://api.obis.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Records of a marine species

`science.obis_ocean_biodivers_biodiversity.get` · `GET /v3/occurrence` · passed 3/3 live tests, ~625 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `scientificname` | yes | string | `"Delphinus delphis"` |
| `size` | yes | integer | `5` |

Example:

```json
{
  "action": "science.obis_ocean_biodivers_biodiversity.get",
  "inputs": {
    "scientificname": "Delphinus delphis",
    "size": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://api.obis.org.

