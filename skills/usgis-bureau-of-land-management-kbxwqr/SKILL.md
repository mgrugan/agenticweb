# Bureau of Land Management

Public records and map data published by Bureau of Land Management in the United States: BLM Natl Land and Water Conservation Fund LWCF Polygons, BLM Natl Helium Agreements, BLM Natl USGS Known Historic Helium Areas.

- **Category:** government
- **Website:** https://services1.arcgis.com/KbxwQRRfWyEYLgp4/arcgis/rest/services
- **API:** https://services1.arcgis.com/KbxwQRRfWyEYLgp4/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Bureau of Land Management

`government.usgis_bureau_of_land_services.list` · `GET /services` · passed 3/3 live tests, ~1201 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bureau_of_land_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### BLM Natl Land and Water Conservation Fund LWCF Polygons (Bureau of Land Manag…

`government.usgis_bureau_of_land_top1.get` · `GET /services/BLM_Natl_Land_and_Water_Conservation_Fund_LWCF_Polygons/FeatureServer/2/query` · passed 3/3 live tests, ~43 ms

This dataset represents locations for LWCF acquisitions, dissolved by case ID.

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
  "action": "government.usgis_bureau_of_land_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BLM Natl Helium Agreements (Bureau of Land Management)

`government.usgis_bureau_of_land_top2.get` · `GET /services/BLM_Natl_Helium_Agreements/FeatureServer/0/query` · passed 3/3 live tests, ~44 ms

To display the locations of BLM administered helium agreements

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
  "action": "government.usgis_bureau_of_land_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BLM Natl USGS Known Historic Helium Areas (Bureau of Land Management)

`government.usgis_bureau_of_land_top3.get` · `GET /services/BLM_Natl_USGS_Known_Historic_Helium_Areas/FeatureServer/0/query` · passed 3/3 live tests, ~121 ms

This dataset was created to document the historic known natural occurrence of helium throughout the United States.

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
  "action": "government.usgis_bureau_of_land_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Bureau of Land Management

`government.usgis_bureau_of_land_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~5 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"BLM_Natl_Land_and_Water_Conservation_Fund_LWCF_Polygons"` |
| `layer` | yes | integer | `2` |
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
  "action": "government.usgis_bureau_of_land_rows.get",
  "inputs": {
    "service": "BLM_Natl_Land_and_Water_Conservation_Fund_LWCF_Polygons",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

