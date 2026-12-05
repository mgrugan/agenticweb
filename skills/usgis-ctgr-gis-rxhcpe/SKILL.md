# CTGR GIS

Public records and map data published by CTGR GIS in the United States: Ceded Lands Treaties, Ceded lands.

- **Category:** government
- **Website:** https://services.arcgis.com/rXhcPEmUJQ4OH6L2/arcgis/rest/services
- **API:** https://services.arcgis.com/rXhcPEmUJQ4OH6L2/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by CTGR GIS

`government.usgis_ctgr_gis_rxhcp_services.list` · `GET /services` · passed 3/3 live tests, ~231 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ctgr_gis_rxhcp_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Ceded Lands Treaties (CTGR GIS)

`government.usgis_ctgr_gis_rxhcp_top1.get` · `GET /services/Ceded_Lands_Treaties/FeatureServer/0/query` · passed 3/3 live tests, ~230 ms

Ceded Lands for the Confederated Tribes of Grand Ronde.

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
  "action": "government.usgis_ctgr_gis_rxhcp_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ceded lands (CTGR GIS)

`government.usgis_ctgr_gis_rxhcp_top2.get` · `GET /services/Ceded_lands/FeatureServer/0/query` · passed 3/3 live tests, ~150 ms

Ceded :Lands of the Confederated tribe sof Grand Ronde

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
  "action": "government.usgis_ctgr_gis_rxhcp_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by CTGR GIS

`government.usgis_ctgr_gis_rxhcp_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~78 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Ceded_Lands_Treaties"` |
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
  "action": "government.usgis_ctgr_gis_rxhcp_rows.get",
  "inputs": {
    "service": "Ceded_Lands_Treaties",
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

