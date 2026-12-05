# City of Courtenay GIS

Public records and map data published by City of Courtenay GIS in the United States: OCP Land Use 2022, Courtenay Parcels.

- **Category:** government
- **Website:** https://services3.arcgis.com/PwS5hVLYsEN2U36s/arcgis/rest/services
- **API:** https://services3.arcgis.com/PwS5hVLYsEN2U36s/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### OCP Land Use 2022 (City of Courtenay GIS)

`government.usgis_city_of_courte_top1.get` · `GET /services/OCP_Land_Use_2022/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

OCP Land Use 2022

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
  "action": "government.usgis_city_of_courte_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Courtenay Parcels (City of Courtenay GIS)

`government.usgis_city_of_courte_top2.get` · `GET /services/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~195 ms

Parcel boundaries within the City of Courtenay derived from authoritative cadastral data.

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
  "action": "government.usgis_city_of_courte_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Courtenay GIS

`government.usgis_city_of_courte_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"OCP_Land_Use_2022"` |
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
  "action": "government.usgis_city_of_courte_rows.get",
  "inputs": {
    "service": "OCP_Land_Use_2022",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services`: failed live test: unstable response shape

