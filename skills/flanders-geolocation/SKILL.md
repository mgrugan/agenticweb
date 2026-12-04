# Flanders Address Geolocation (Belgium)

Geocode and autocomplete addresses in Flanders and Brussels, returning the standard address, postcode, municipality and coordinates.

- **Category:** places
- **Website:** https://www.vlaanderen.be/digitaal-vlaanderen/onze-oplossingen/geolocation
- **API:** https://geo.api.vlaanderen.be
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Geocode a Flemish address

`places.flanders_geolocation_geocoding.search` · `GET /geolocation/v4/Location` · passed 3/3 live tests, ~130 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"Grote Markt 1 Antwerpen"` |
| `c` | no | integer |  |

Example:

```json
{
  "action": "places.flanders_geolocation_geocoding.search",
  "inputs": {
    "q": "Grote Markt 1 Antwerpen"
  }
}
```

### Suggest matching addresses for partial text

`places.flanders_geolocation_geocoding2.search` · `GET /geolocation/v4/Suggestion` · passed 3/3 live tests, ~117 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"Grote Markt Antw"` |
| `c` | no | integer |  |

Example:

```json
{
  "action": "places.flanders_geolocation_geocoding2.search",
  "inputs": {
    "q": "Grote Markt Antw"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.vlaanderen.be.

