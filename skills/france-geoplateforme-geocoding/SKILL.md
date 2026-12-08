# French Address Search (Géoplateforme)

Official French address search: find the coordinates of any address in France, or the address at given coordinates.

- **Category:** places
- **Website:** https://geoservices.ign.fr/documentation/services/services-geoplateforme/geocodage
- **API:** https://data.geopf.fr
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find a French address and its coordinates

`places.france_geoplateforme_geocoding.search` · `GET /geocodage/search` · passed 3/3 live tests, ~622 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"8 bd du port"` |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "places.france_geoplateforme_geocoding.search",
  "inputs": {
    "q": "8 bd du port",
    "limit": 3
  }
}
```

### Nearest French address to coordinates

`places.france_geoplateforme_geocoding.get` · `GET /geocodage/reverse` · passed 3/3 live tests, ~571 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lon` | yes | number | `2.3522` |
| `lat` | yes | number | `48.8566` |
| `limit` | no | integer | `1` |

Example:

```json
{
  "action": "places.france_geoplateforme_geocoding.get",
  "inputs": {
    "lon": 2.3522,
    "lat": 48.8566,
    "limit": 1
  }
}
```

## Site map

Crawled 0 page(s) on https://geoservices.ign.fr.

