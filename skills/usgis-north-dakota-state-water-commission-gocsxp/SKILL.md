# North Dakota State Water Commission

Public records and map data published by North Dakota State Water Commission in the United States: NDGISHUB Parcels, NDGISHUB County Boundaries, NDGISHUB City Boundaries.

- **Category:** government
- **Website:** https://services1.arcgis.com/GOcSXpzwBHyk2nog/arcgis/rest/services
- **API:** https://services1.arcgis.com/GOcSXpzwBHyk2nog/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by North Dakota State Water Commission

`government.usgis_north_dakota_s_services.list` · `GET /services` · passed 3/3 live tests, ~261 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_north_dakota_s_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NDGISHUB County Boundaries (North Dakota State Water Commission)

`government.usgis_north_dakota_s_top2.get` · `GET /services/NDGISHUB_County_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

Shows North Dakota county boundaries.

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
  "action": "government.usgis_north_dakota_s_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NDGISHUB City Boundaries (North Dakota State Water Commission)

`government.usgis_north_dakota_s_top3.get` · `GET /services/NDGISHUB_City_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

These are the incorporated or municipal areas within North Dakota.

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
  "action": "government.usgis_north_dakota_s_top3.get",
  "inputs": {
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

- `/services/NDGISHUB_Parcels/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

