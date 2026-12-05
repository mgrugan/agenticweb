# Michigan Department of Transportation

Public records and map data published by Michigan Department of Transportation in the United States: MDOT Rest Areas & Welcome Centers, MDOT Mile Markers, Traffic Volumes 2025.

- **Category:** government
- **Website:** https://gisagomdot.state.mi.us/arcgis/rest/services
- **API:** https://gisagomdot.state.mi.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Michigan Department of Transportation

`government.usgis_gisagomdot_sta_services.list` · `GET /services` · passed 3/3 live tests, ~39 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisagomdot_sta_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MDOT Rest Areas & Welcome Centers (Michigan Department of Transportation)

`government.usgis_gisagomdot_sta_top1.get` · `GET /services/MDOT/MdotRestAreaPublic/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

MDOT Rest Areas & Welcome Centers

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
  "action": "government.usgis_gisagomdot_sta_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MDOT Mile Markers (Michigan Department of Transportation)

`government.usgis_gisagomdot_sta_top2.get` · `GET /services/MDOT/MdotMileMarker/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

An inventory of MDOT mile marker posts.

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
  "action": "government.usgis_gisagomdot_sta_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Traffic Volumes 2025 (Michigan Department of Transportation)

`government.usgis_gisagomdot_sta_top3.get` · `GET /services/MDOT/MdotAadtCaadt2025/FeatureServer/0/query` · passed 3/3 live tests, ~75 ms

MDOT Annual Average Daily Traffic and Commerical Annual Average Daily Traffic (2025)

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
  "action": "government.usgis_gisagomdot_sta_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisagomdot.state.mi.us.

