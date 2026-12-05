# Iron County GIS

Public records and map data published by Iron County GIS in the United States: Townships, Sections, Municipalities.

- **Category:** government
- **Website:** https://services.arcgis.com/xGNWaeXY0POVazgT/arcgis/rest/services
- **API:** https://services.arcgis.com/xGNWaeXY0POVazgT/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Iron County GIS

`government.usgis_iron_county_gi_services.list` · `GET /services` · passed 3/3 live tests, ~345 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_iron_county_gi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Townships (Iron County GIS)

`government.usgis_iron_county_gi_top1.get` · `GET /services/Townships/FeatureServer/0/query` · passed 3/3 live tests, ~145 ms

Townships in Iron County Utah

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
  "action": "government.usgis_iron_county_gi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sections (Iron County GIS)

`government.usgis_iron_county_gi_top2.get` · `GET /services/Sections/FeatureServer/0/query` · passed 3/3 live tests, ~221 ms

Sections within Iron County Utah.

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
  "action": "government.usgis_iron_county_gi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Municipalities (Iron County GIS)

`government.usgis_iron_county_gi_top3.get` · `GET /services/Municipalities/FeatureServer/0/query` · passed 3/3 live tests, ~181 ms

Iron County Utah Municipalities.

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
  "action": "government.usgis_iron_county_gi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Iron County GIS

`government.usgis_iron_county_gi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~111 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Townships"` |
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
  "action": "government.usgis_iron_county_gi_rows.get",
  "inputs": {
    "service": "Townships",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

