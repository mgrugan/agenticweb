# New York State Address Geocoder

Turn a New York State street address into coordinates using the state's official address points.

- **Category:** places
- **Website:** https://gis.ny.gov/address-geocoder
- **API:** https://gisservices.its.ny.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Geocode a New York address

`places.us_ny_state_geocoder_geocoding.list` · `GET /arcgis/rest/services/Locators/Street_and_Address_Composite/GeocodeServer/findAddressCandidates` · passed 3/3 live tests, ~103 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `SingleLine` | yes | string | `"1 Empire State Plaza Albany"` |
| `maxLocations` | yes | integer | `2` |
| `outFields` | no | string |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "places.us_ny_state_geocoder_geocoding.list",
  "inputs": {
    "SingleLine": "1 Empire State Plaza Albany",
    "maxLocations": 2,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://gis.ny.gov.

