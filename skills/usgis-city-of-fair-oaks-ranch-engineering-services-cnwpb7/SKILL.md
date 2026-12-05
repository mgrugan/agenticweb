# City of Fair Oaks Ranch – Engineering Services

Public records and map data published by City of Fair Oaks Ranch – Engineering Services in the United States: Fair Oaks Ranch Jurisdictional Boundaries, Zoning (Public View).

- **Category:** government
- **Website:** https://services6.arcgis.com/Cnwpb7mZuifVHE6A/arcgis/rest/services
- **API:** https://services6.arcgis.com/Cnwpb7mZuifVHE6A/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Fair Oaks Ranch – Engineering…

`government.usgis_city_of_fair_o_services.list` · `GET /services` · passed 3/3 live tests, ~220 ms

List the map data services published by City of Fair Oaks Ranch – Engineering Services

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_fair_o_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Fair Oaks Ranch Jurisdictional Boundaries (City of Fair Oaks Ranch – Engineer…

`government.usgis_city_of_fair_o_top1.get` · `GET /services/FOR_Jurisdictional/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

This layer delineates the official jurisdictional boundaries of the City of Fair Oaks Ranch, including both incorporated City Limits and the Extraterritorial Jurisdiction (ETJ), as recognized under Texas law.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_fair_o_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Fair Oaks Ranch – Engineeri…

`government.usgis_city_of_fair_o_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~40 ms

Get rows from any data layer published by City of Fair Oaks Ranch – Engineering Services

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"FOR_Jurisdictional"` |
| `layer` | yes | integer | `0` |
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_fair_o_rows.get",
  "inputs": {
    "service": "FOR_Jurisdictional",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services/Zoning_view/FeatureServer/0/query`: failed live test: site returned an error

