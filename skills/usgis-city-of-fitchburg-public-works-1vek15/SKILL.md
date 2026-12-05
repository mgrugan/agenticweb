# City of Fitchburg Public Works

Public records and map data published by City of Fitchburg Public Works in the United States: Parks, Wards PollingPlace, Zoning.

- **Category:** government
- **Website:** https://services1.arcgis.com/1VeK15F7oaitDair/arcgis/rest/services
- **API:** https://services1.arcgis.com/1VeK15F7oaitDair/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Parks (City of Fitchburg Public Works)

`government.usgis_city_of_fitchb_top1.get` · `GET /services/Fitchburg_Parks/FeatureServer/0/query` · passed 3/3 live tests, ~1806 ms

City of Fitchburg Parks and Open Spaces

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
  "action": "government.usgis_city_of_fitchb_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Wards PollingPlace (City of Fitchburg Public Works)

`government.usgis_city_of_fitchb_top2.get` · `GET /services/Wards_PollingPlace/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

City of Fitchburg Polling Locations and associated Wards.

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
  "action": "government.usgis_city_of_fitchb_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Zoning (City of Fitchburg Public Works)

`government.usgis_city_of_fitchb_top3.get` · `GET /services/Zoning/FeatureServer/3/query` · passed 3/3 live tests, ~110 ms

Fitchburg. Wisconsin Zoning.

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
  "action": "government.usgis_city_of_fitchb_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Fitchburg Public Works

`government.usgis_city_of_fitchb_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~78 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Fitchburg_Parks"` |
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
  "action": "government.usgis_city_of_fitchb_rows.get",
  "inputs": {
    "service": "Fitchburg_Parks",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services`: failed live test: unstable response shape

