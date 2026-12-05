# USGS

Public records and map data published by USGS in the United States: Florida State Park Roads, Statewide Basin Management Action Plan (BMAP) General Areas, Outstanding Florida Waters.

- **Category:** government
- **Website:** https://ca.dep.state.fl.us/arcgis/rest/services
- **API:** https://ca.dep.state.fl.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by USGS

`government.usgis_ca_dep_state_f_services.list` · `GET /services` · passed 3/3 live tests, ~408 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ca_dep_state_f_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Florida State Park Roads (USGS)

`government.usgis_ca_dep_state_f_top1.get` · `GET /services/OpenData/PARKS_BOUNDARIES/MapServer/0/query` · passed 3/3 live tests, ~114 ms

This data is intended for use in visualization and analysis of roads in Florida state parks.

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
  "action": "government.usgis_ca_dep_state_f_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Statewide Basin Management Action Plan (BMAP) General Areas (USGS)

`government.usgis_ca_dep_state_f_top2.get` · `GET /services/OpenData/STATEWIDE_BMAP/MapServer/0/query` · passed 3/3 live tests, ~183 ms

To spatially represent the areas where a BMAP is being prepared and areas where a BMAP is adopted. The purpose of this layer to show the land areas subject to a BMAP and the water areas that are being restored.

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
  "action": "government.usgis_ca_dep_state_f_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Outstanding Florida Waters (USGS)

`government.usgis_ca_dep_state_f_top3.get` · `GET /services/OpenData/OFW/MapServer/0/query` · passed 3/3 live tests, ~240 ms

The legislature of the State of Florida established a category of surface water features called Outstanding Florida Waters (OFWs) that are to be protected from any degradation from their current water quality classification. A description of the water features eligible for inclusion as an OFW and a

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
  "action": "government.usgis_ca_dep_state_f_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://ca.dep.state.fl.us.

