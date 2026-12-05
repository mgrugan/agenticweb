# Cagary City

Public records and map data published by Cagary City in the United States: g boundaries, OrdonezMariane GEOS450 FP, GEOS450 Assign3 Ness Map.

- **Category:** government
- **Website:** https://services.arcgis.com/xYjDUN35YwdCEcMm/arcgis/rest/services
- **API:** https://services.arcgis.com/xYjDUN35YwdCEcMm/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Cagary City

`government.usgis_cagary_city_xy_services.list` · `GET /services` · passed 3/3 live tests, ~4837 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_cagary_city_xy_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### OrdonezMariane GEOS450 FP (Cagary City)

`government.usgis_cagary_city_xy_top2.get` · `GET /services/OrdonezMariane_GEOS450_FP/FeatureServer/0/query` · passed 3/3 live tests, ~240 ms

Flood Hazard and Exposure Map of the City of Calgary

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
  "action": "government.usgis_cagary_city_xy_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GEOS450 Assign3 Ness Map (Cagary City)

`government.usgis_cagary_city_xy_top3.get` · `GET /services/GEOS450_Assign3_Ness_Map/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

Badlands National Park Interactive Map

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
  "action": "government.usgis_cagary_city_xy_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/g_boundaries/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

