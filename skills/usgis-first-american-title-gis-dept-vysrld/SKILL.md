# First American Title GIS Dept

Public records and map data published by First American Title GIS Dept in the United States: OR WeeklyMaps Defaults, OR WeeklyMaps Auctions, OR WeeklyMaps TuesdayTour.

- **Category:** government
- **Website:** https://services.arcgis.com/VYsrLd1WbPJ93eyz/arcgis/rest/services
- **API:** https://services.arcgis.com/VYsrLd1WbPJ93eyz/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by First American Title GIS Dept

`government.usgis_first_american_services.list` · `GET /services` · passed 3/3 live tests, ~1470 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_first_american_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### OR WeeklyMaps Defaults (First American Title GIS Dept)

`government.usgis_first_american_top1.get` · `GET /services/OR_WeeklyMaps_Defaults/FeatureServer/2/query` · passed 3/3 live tests, ~117 ms

OR state weekly Defaults NOD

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
  "action": "government.usgis_first_american_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OR WeeklyMaps Auctions (First American Title GIS Dept)

`government.usgis_first_american_top2.get` · `GET /services/OR_WeeklyMaps_Auctions/FeatureServer/2/query` · passed 3/3 live tests, ~97 ms

OR state weekly Auctions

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
  "action": "government.usgis_first_american_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OR WeeklyMaps TuesdayTour (First American Title GIS Dept)

`government.usgis_first_american_top3.get` · `GET /services/OR_WeeklyMaps_TuesdayTour/FeatureServer/0/query` · passed 3/3 live tests, ~642 ms

Oregon Tuesday Broker Tour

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
  "action": "government.usgis_first_american_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by First American Title GIS Dept

`government.usgis_first_american_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~724 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"OR_WeeklyMaps_Defaults"` |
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
  "action": "government.usgis_first_american_rows.get",
  "inputs": {
    "service": "OR_WeeklyMaps_Defaults",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

