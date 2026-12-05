# USGS

Public records and map data published by USGS in the United States: Hydrogeologic Units of Long Island, ESALEN, NAUVOO.

- **Category:** government
- **Website:** https://services5.arcgis.com/hOmEHPklHHsK7M4J/arcgis/rest/services
- **API:** https://services5.arcgis.com/hOmEHPklHHsK7M4J/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by USGS

`government.usgis_usgs_homehp_services.list` · `GET /services` · passed 3/3 live tests, ~196 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_usgs_homehp_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Hydrogeologic Units of Long Island (USGS)

`government.usgis_usgs_homehp_top1.get` · `GET /services/Hydrogeologic_Units_of_Long_Island/FeatureServer/0/query` · passed 3/3 live tests, ~156 ms

Layer provided by USGS. Hydrologic Investigations Atlas HA-709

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
  "action": "government.usgis_usgs_homehp_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ESALEN (USGS)

`government.usgis_usgs_homehp_top2.get` · `GET /services/ESALEN/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

Esalen, California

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
  "action": "government.usgis_usgs_homehp_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NAUVOO (USGS)

`government.usgis_usgs_homehp_top3.get` · `GET /services/NAUVOO/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

Nauvoo, Illinois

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
  "action": "government.usgis_usgs_homehp_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by USGS

`government.usgis_usgs_homehp_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~28 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Hydrogeologic_Units_of_Long_Island"` |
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
  "action": "government.usgis_usgs_homehp_rows.get",
  "inputs": {
    "service": "Hydrogeologic_Units_of_Long_Island",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

