# City of Hayward GIS

Public records and map data published by City of Hayward GIS in the United States: Hayward Police Department Public Crime Data, COH Webmap, Opportunity Zones.

- **Category:** government
- **Website:** https://services3.arcgis.com/VRO5V8PH7DzSE6AU/arcgis/rest/services
- **API:** https://services3.arcgis.com/VRO5V8PH7DzSE6AU/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Hayward GIS

`government.usgis_city_of_haywar_services.list` · `GET /services` · passed 3/3 live tests, ~192 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_haywar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Hayward Police Department Public Crime Data (City of Hayward GIS)

`government.usgis_city_of_haywar_top1.get` · `GET /services/Crime_Data_Public/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

Hayward Police Department Crime Data for the past 180 days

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
  "action": "government.usgis_city_of_haywar_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### COH Webmap (City of Hayward GIS)

`government.usgis_city_of_haywar_top2.get` · `GET /services/COH_Webmap/FeatureServer/61/query` · passed 3/3 live tests, ~93 ms

City of Hayward Map for GIS Planning site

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
  "action": "government.usgis_city_of_haywar_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Opportunity Zones (City of Hayward GIS)

`government.usgis_city_of_haywar_top3.get` · `GET /services/Opportunity_Zones/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

City of Hayward Opportunity Zones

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
  "action": "government.usgis_city_of_haywar_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Hayward GIS

`government.usgis_city_of_haywar_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Crime_Data_Public"` |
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
  "action": "government.usgis_city_of_haywar_rows.get",
  "inputs": {
    "service": "Crime_Data_Public",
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

