# U.S. EPA Office of Land and Emergency Management

Public records and map data published by U.S. EPA Office of Land and Emergency Management in the United States: Environmental Sampling Results, NWI, EPA Superfund Site Boundaries.

- **Category:** government
- **Website:** https://services6.arcgis.com/jnqx1oQercFDVRJm/arcgis/rest/services
- **API:** https://services6.arcgis.com/jnqx1oQercFDVRJm/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. EPA Office of Land and Emergency…

`government.usgis_u_s_epa_office_services.list` · `GET /services` · passed 3/3 live tests, ~123 ms

List the map data services published by U.S. EPA Office of Land and Emergency Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_epa_office_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Environmental Sampling Results (U.S. EPA Office of Land and Emergency Managem…

`government.usgis_u_s_epa_office_top1.get` · `GET /services/Environmental_Sampling_Results/FeatureServer/2/query` · passed 3/3 live tests, ~115 ms

Field results from environmental sampling efforts at the USACE Brandon Road Interbasin Project. Updated daily as data becomes available. Last updated: 10/21/2026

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
  "action": "government.usgis_u_s_epa_office_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NWI (U.S. EPA Office of Land and Emergency Management)

`government.usgis_u_s_epa_office_top2.get` · `GET /services/NWI/FeatureServer/11/query` · passed 3/3 live tests, ~111 ms

The present goal of the Service is to provide the citizens of the United States and its Trust Territories with current geospatially referenced information on the status, extent, characteristics and functions of wetlands, riparian, deepwater and related aquatic habitats in priority areas to promote t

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
  "action": "government.usgis_u_s_epa_office_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### EPA Superfund Site Boundaries (U.S. EPA Office of Land and Emergency Management)

`government.usgis_u_s_epa_office_top3.get` · `GET /services/EPA_Superfund_Site_Boundaries/FeatureServer/2/query` · passed 3/3 live tests, ~112 ms

U.S. EPA Superfund Site boundaries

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
  "action": "government.usgis_u_s_epa_office_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. EPA Office of Land and Emergen…

`government.usgis_u_s_epa_office_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~90 ms

Get rows from any data layer published by U.S. EPA Office of Land and Emergency Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Environmental_Sampling_Results"` |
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
  "action": "government.usgis_u_s_epa_office_rows.get",
  "inputs": {
    "service": "Environmental_Sampling_Results",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

