# U.S. Geological Survey

Public records and map data published by U.S. Geological Survey in the United States: Watersheds-HUC08, Intermittent and Ephemeral Streams.

- **Category:** government
- **Website:** https://hydro.nationalmap.gov/arcgis/rest/services
- **API:** https://hydro.nationalmap.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Geological Survey

`government.usgis_hydro_national_services.list` · `GET /services` · passed 3/3 live tests, ~69 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_hydro_national_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Watersheds-HUC08 (U.S. Geological Survey)

`government.usgis_hydro_national_top1.get` · `GET /services/wbd/MapServer/0/query` · passed 3/3 live tests, ~79 ms

HUC8 watersheds compiled from U.S. Geological Survey (USGS) National Hydrography Dataset (NHD) and U.S. Department of Agriculture (USDA) National Resources Conservation Service (NRCS) Watershed Boundary Dataset (WBD) sources.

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
  "action": "government.usgis_hydro_national_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Intermittent and Ephemeral Streams (U.S. Geological Survey)

`government.usgis_hydro_national_top2.get` · `GET /services/NHDPlus_HR/MapServer/0/query` · passed 3/3 live tests, ~84 ms

Intermittent and Ephemeral Streams, published by U.S. Geological Survey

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
  "action": "government.usgis_hydro_national_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://hydro.nationalmap.gov.

