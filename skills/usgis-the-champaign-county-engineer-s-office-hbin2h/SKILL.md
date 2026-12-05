# The Champaign County Engineer's Office

Public records and map data published by The Champaign County Engineer's Office in the United States: Roads AuditorWebsite, Champaign County Ohio School Districts, Neighborhood Codes.

- **Category:** government
- **Website:** https://services5.arcgis.com/HBIN2hfRscrws7eM/arcgis/rest/services
- **API:** https://services5.arcgis.com/HBIN2hfRscrws7eM/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by The Champaign County Engineer's Office

`government.usgis_the_champaign_services.list` · `GET /services` · passed 3/3 live tests, ~204 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_the_champaign_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Champaign County Ohio School Districts (The Champaign County Engineer's Office)

`government.usgis_the_champaign_top2.get` · `GET /services/school_districts/FeatureServer/1/query` · passed 3/3 live tests, ~83 ms

This feature class/shapefile captures public school district boundaries within the political boundries of Champaign County Ohio.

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
  "action": "government.usgis_the_champaign_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Neighborhood Codes (The Champaign County Engineer's Office)

`government.usgis_the_champaign_top3.get` · `GET /services/Neighborhood_Codes/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

Champaign County Parcels Symbolized by neighborhood codes.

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
  "action": "government.usgis_the_champaign_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/Roads_AuditorWebsite/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

