# NM State Land Office

Public records and map data published by NM State Land Office in the United States: SLO Ownership, CCAA - Black River - WebFeatureLayersBundle.

- **Category:** government
- **Website:** https://services.arcgis.com/Q9QQSVOAHRxwpHPK/arcgis/rest/services
- **API:** https://services.arcgis.com/Q9QQSVOAHRxwpHPK/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NM State Land Office

`government.usgis_nm_state_land_services.list` · `GET /services` · passed 3/3 live tests, ~155 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nm_state_land_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SLO Ownership (NM State Land Office)

`government.usgis_nm_state_land_top1.get` · `GET /services/SLO_Ownership/FeatureServer/0/query` · passed 3/3 live tests, ~139 ms

NM State Land Office ownership - Surface and Subsurface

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
  "action": "government.usgis_nm_state_land_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CCAA - Black River - WebFeatureLayersBundle (NM State Land Office)

`government.usgis_nm_state_land_top2.get` · `GET /services/CCAA___Black_River_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~146 ms

Web Map, Application, & hosted feature layers are for the spatial & visual analysis of OSE PODs within the Black River Hydrological Unit, and their candidacy...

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
  "action": "government.usgis_nm_state_land_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NM State Land Office

`government.usgis_nm_state_land_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~77 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SLO_Ownership"` |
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
  "action": "government.usgis_nm_state_land_rows.get",
  "inputs": {
    "service": "SLO_Ownership",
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

