# smgis.sanmarcostx.gov

Public records and map data published by smgis.sanmarcostx.gov in the United States: Texas State, City Parks, Central Business District.

- **Category:** government
- **Website:** https://smgis.sanmarcostx.gov/arcgis/rest/services
- **API:** https://smgis.sanmarcostx.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by smgis.sanmarcostx.gov

`government.usgis_smgis_sanmarco_services.list` · `GET /services` · passed 3/3 live tests, ~90 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_smgis_sanmarco_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Texas State (smgis.sanmarcostx.gov)

`government.usgis_smgis_sanmarco_top1.get` · `GET /services/AllDataProd/GISBase_prod/MapServer/0/query` · passed 3/3 live tests, ~123 ms

Texas State boundary layer published to external server and saved as item for use in bike map with styling to match the printed bike map.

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
  "action": "government.usgis_smgis_sanmarco_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Parks (smgis.sanmarcostx.gov)

`government.usgis_smgis_sanmarco_top2.get` · `GET /services/AllDataProd/CS_prod/MapServer/2/query` · passed 3/3 live tests, ~126 ms

City parks data published to external server and saved as an item for use in the Bike Map.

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
  "action": "government.usgis_smgis_sanmarco_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Central Business District (smgis.sanmarcostx.gov)

`government.usgis_smgis_sanmarco_top3.get` · `GET /services/AllDataProd/DS_prod/MapServer/1/query` · passed 3/3 live tests, ~124 ms

Data published to external server and saved as item for use in bike map. Styling properties match printed version of map.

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
  "action": "government.usgis_smgis_sanmarco_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://smgis.sanmarcostx.gov.

