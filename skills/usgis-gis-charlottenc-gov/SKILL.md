# Charlotte Department of Transportation

Public records and map data published by Charlotte Department of Transportation in the United States: Rezonings, Rezoning History, Storm Water Easements.

- **Category:** government
- **Website:** https://gis.charlottenc.gov/arcgis/rest/services
- **API:** https://gis.charlottenc.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Charlotte Department of Transportation

`government.usgis_gis_charlotten_services.list` · `GET /services` · passed 3/3 live tests, ~101 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_charlotten_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Rezonings (Charlotte Department of Transportation)

`government.usgis_gis_charlotten_top1.get` · `GET /services/PLN/Rezonings/MapServer/0/query` · passed 3/3 live tests, ~185 ms

Spatial Dataset used to display rezoning cases where a petitioner is requesting a change in the zoning classification for their parcel of land. If the rezoning is approved by City Council it is reflected in the Zoning Spatial Dataset.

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
  "action": "government.usgis_gis_charlotten_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Rezoning History (Charlotte Department of Transportation)

`government.usgis_gis_charlotten_top2.get` · `GET /services/PLN/RezoningHistory/MapServer/0/query` · passed 3/3 live tests, ~160 ms

This dataset was generated to publish a geospatial inventory of Rezoning History in Mecklenburg County, NC. This data serves to support and assist the Charlotte Planning, Design & Development Department, The City of Charlotte, and others in Urban Planning decisions.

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
  "action": "government.usgis_gis_charlotten_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Storm Water Easements (Charlotte Department of Transportation)

`government.usgis_gis_charlotten_top3.get` · `GET /services/STM/StormWaterEasements/MapServer/0/query` · passed 3/3 live tests, ~163 ms

Easements' location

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
  "action": "government.usgis_gis_charlotten_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.charlottenc.gov.

