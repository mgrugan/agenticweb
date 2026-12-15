# Texas Geographic Information Office

Look up Texas city records with population estimates and official address points.

- **Category:** places
- **Website:** https://feature.geographic.texas.gov/arcgis/rest/services
- **API:** https://feature.geographic.texas.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Texas cities with population estimates

`places.us_texas_geographic_cities.get` · `GET /arcgis/rest/services/City_Boundaries/Texas_City_Boundaries/MapServer/0/query` · passed 3/3 live tests, ~164 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"city_name='Austin'"` |
| `outFields` | yes | string | `"city_name,geo_id,gnis,popest2020,popest2025"` |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `3` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "places.us_texas_geographic_cities.get",
  "inputs": {
    "where": "city_name='Austin'",
    "outFields": "city_name,geo_id,gnis,popest2020,popest2025",
    "returnGeometry": false,
    "resultRecordCount": 3,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://feature.geographic.texas.gov.

## Not used

- `/arcgis/rest/services/Address_Points/stratmap_address_points_48_most_recent/MapServer/0/query`: failed live test: timeout

