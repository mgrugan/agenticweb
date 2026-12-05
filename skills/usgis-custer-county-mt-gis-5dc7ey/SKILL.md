# CUSTER COUNTY MT GIS

Public records and map data published by CUSTER COUNTY MT GIS in the United States: Bridges Collector, CusterGarfieldBasemap2, Custer County Bridge Collection Points Public View.

- **Category:** government
- **Website:** https://services7.arcgis.com/5Dc7eYvEZWTaCKI4/arcgis/rest/services
- **API:** https://services7.arcgis.com/5Dc7eYvEZWTaCKI4/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by CUSTER COUNTY MT GIS

`government.usgis_custer_county_services.list` · `GET /services` · passed 3/3 live tests, ~563 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_custer_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Bridges Collector (CUSTER COUNTY MT GIS)

`government.usgis_custer_county_top1.get` · `GET /services/Bridges_Collector/FeatureServer/0/query` · passed 3/3 live tests, ~164 ms

Custer Garfield Bridges Collector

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
  "action": "government.usgis_custer_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CusterGarfieldBasemap2 (CUSTER COUNTY MT GIS)

`government.usgis_custer_county_top2.get` · `GET /services/CusterGarfieldBasemap2/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

Custer Garfield Basemap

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
  "action": "government.usgis_custer_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Custer County Bridge Collection Points Public View (CUSTER COUNTY MT GIS)

`government.usgis_custer_county_top3.get` · `GET /services/Custer_County_Bridge_Collection_Points_Public_View/FeatureServer/0/query` · passed 3/3 live tests, ~637 ms

Providing a standardized field inventory of bridge characteristics helps government agencies assess and maintain their assets. Field collection was performed in the center of the existing roadway in the center of the bridge as near as could be determined. Data points collected are within sub foot ac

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
  "action": "government.usgis_custer_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by CUSTER COUNTY MT GIS

`government.usgis_custer_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~106 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Bridges_Collector"` |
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
  "action": "government.usgis_custer_county_rows.get",
  "inputs": {
    "service": "Bridges_Collector",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

