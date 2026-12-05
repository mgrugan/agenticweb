# The Cuyahoga County Board of Elections - GIS Department

Public records and map data published by The Cuyahoga County Board of Elections - GIS Department in the United States: Voting Precincts region, Polling Locations point.

- **Category:** government
- **Website:** https://services7.arcgis.com/GXM8JipKyc0m6HBi/arcgis/rest/services
- **API:** https://services7.arcgis.com/GXM8JipKyc0m6HBi/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by The Cuyahoga County Board of Election…

`government.usgis_the_cuyahoga_c_services.list` · `GET /services` · passed 3/3 live tests, ~371 ms

List the map data services published by The Cuyahoga County Board of Elections - GIS Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_the_cuyahoga_c_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/Voting_Precincts_region/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Polling_Locations_point/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

