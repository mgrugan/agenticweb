# British Columbia Address Geocoder

Clean, standardise and geocode street addresses in British Columbia, Canada, with a match score for each result.

- **Category:** places
- **Website:** https://www2.gov.bc.ca/gov/content/data/geographic-data-services/location-services/geocoder
- **API:** https://geocoder.api.gov.bc.ca
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Standardise and geocode a BC address

`places.bc_address_geocoder_geocoding.get` · `GET /addresses.json` · passed 3/3 live tests, ~236 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `addressString` | yes | string | `"525 Superior St Victoria BC"` |
| `maxResults` | no | integer | `3` |

Example:

```json
{
  "action": "places.bc_address_geocoder_geocoding.get",
  "inputs": {
    "addressString": "525 Superior St Victoria BC",
    "maxResults": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://www2.gov.bc.ca.
Forms found: 3 (0 search).

