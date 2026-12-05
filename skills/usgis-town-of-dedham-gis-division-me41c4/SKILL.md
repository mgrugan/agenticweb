# Town of Dedham GIS Division

Public records and map data published by Town of Dedham GIS Division in the United States: WetlandBuffers, Wetlands MassGIS, VillageCemeteryHistory.

- **Category:** government
- **Website:** https://services1.arcgis.com/me41C4ZTLmDO2rPK/arcgis/rest/services
- **API:** https://services1.arcgis.com/me41C4ZTLmDO2rPK/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Dedham GIS Division

`government.usgis_town_of_dedham_services.list` · `GET /services` · passed 3/3 live tests, ~256 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_town_of_dedham_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WetlandBuffers (Town of Dedham GIS Division)

`government.usgis_town_of_dedham_top1.get` · `GET /services/WetlandBuffers/FeatureServer/2/query` · passed 3/3 live tests, ~167 ms

Wetland and open water buffers for Dedham, MA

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
  "action": "government.usgis_town_of_dedham_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Wetlands MassGIS (Town of Dedham GIS Division)

`government.usgis_town_of_dedham_top2.get` · `GET /services/Wetlands_MassGIS/FeatureServer/1/query` · passed 3/3 live tests, ~102 ms

Identification and delineation of Massachusetts wetlands features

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
  "action": "government.usgis_town_of_dedham_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### VillageCemeteryHistory (Town of Dedham GIS Division)

`government.usgis_town_of_dedham_top3.get` · `GET /services/VillageCemeteryHistory/FeatureServer/0/query` · passed 3/3 live tests, ~127 ms

Village Cemetery History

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
  "action": "government.usgis_town_of_dedham_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Town of Dedham GIS Division

`government.usgis_town_of_dedham_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"WetlandBuffers"` |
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
  "action": "government.usgis_town_of_dedham_rows.get",
  "inputs": {
    "service": "WetlandBuffers",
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

