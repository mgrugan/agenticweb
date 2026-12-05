# Northampton County GIS Division

Public records and map data published by Northampton County GIS Division in the United States: NRP18 NHI CoreHab, Attainability Indicators Municipality, LCNC Freight Parcels 2024.

- **Category:** government
- **Website:** https://services2.arcgis.com/ZktcQDbWRlii7YHf/arcgis/rest/services
- **API:** https://services2.arcgis.com/ZktcQDbWRlii7YHf/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Northampton County GIS Division

`government.usgis_northampton_co_services.list` · `GET /services` · passed 3/3 live tests, ~493 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_northampton_co_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Attainability Indicators Municipality (Northampton County GIS Division)

`government.usgis_northampton_co_top2.get` · `GET /services/Attainability_Indicators_Municipality/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

Attainability Indicators Municipality, published by Northampton County GIS Division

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
  "action": "government.usgis_northampton_co_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LCNC Freight Parcels 2024 (Northampton County GIS Division)

`government.usgis_northampton_co_top3.get` · `GET /services/LCNC_Freight_Parcels_2024/FeatureServer/0/query` · passed 3/3 live tests, ~54 ms

Constitutes a join between the raw spatial parcel polygons with the tax assessment data obtained from the Northampton County Assessment Office.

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
  "action": "government.usgis_northampton_co_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/NRP18_NHI_CoreHab/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

