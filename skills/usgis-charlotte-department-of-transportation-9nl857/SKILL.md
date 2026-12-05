# Charlotte Department of Transportation

Public records and map data published by Charlotte Department of Transportation in the United States: Zoning Map Grid, Collector Streets, Corridors of Opportunity.

- **Category:** government
- **Website:** https://services.arcgis.com/9Nl857LBlQVyzq54/arcgis/rest/services
- **API:** https://services.arcgis.com/9Nl857LBlQVyzq54/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Charlotte Department of Transportation

`government.usgis_charlotte_depa_services.list` · `GET /services` · passed 3/3 live tests, ~804 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_charlotte_depa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Zoning Map Grid (Charlotte Department of Transportation)

`government.usgis_charlotte_depa_top1.get` · `GET /services/Zoning_Map_Grid/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

To provide a comprehensive digital representation overlay for the zoning database to locate and reference all zoning tiles used in the zoning map system of 141 tiles and associated tile map numbers.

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
  "action": "government.usgis_charlotte_depa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Collector Streets (Charlotte Department of Transportation)

`government.usgis_charlotte_depa_top2.get` · `GET /services/Collector_Streets/FeatureServer/0/query` · passed 3/3 live tests, ~149 ms

Existing and Proposed Major & Minor Collectors in Charlotte, NC. This dataset includes the Major Collectors that were approved by City Council in 2000.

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
  "action": "government.usgis_charlotte_depa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Corridors of Opportunity (Charlotte Department of Transportation)

`government.usgis_charlotte_depa_top3.get` · `GET /services/Corridors_of_Opportunity_/FeatureServer/0/query` · passed 3/3 live tests, ~164 ms

Six areas across Charlotte identified in early 2020 through a working group to focus investments and programs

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
  "action": "government.usgis_charlotte_depa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Charlotte Department of Transportation

`government.usgis_charlotte_depa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~113 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Zoning_Map_Grid"` |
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
  "action": "government.usgis_charlotte_depa_rows.get",
  "inputs": {
    "service": "Zoning_Map_Grid",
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

