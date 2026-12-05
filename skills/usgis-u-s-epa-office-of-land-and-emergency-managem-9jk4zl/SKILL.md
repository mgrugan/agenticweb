# U.S. EPA Office of Land and Emergency Management

Public records and map data published by U.S. EPA Office of Land and Emergency Management in the United States: Cyanobacteria concentrations WFL1, Longleaf Ecological Condition, Florida Conservation Lands (FNAI Managed Areas).

- **Category:** government
- **Website:** https://services.arcgis.com/9Jk4Zl9KofTtvg3x/arcgis/rest/services
- **API:** https://services.arcgis.com/9Jk4Zl9KofTtvg3x/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. EPA Office of Land and Emergency…

`government.usgis_u_s_epa_office_services.list` · `GET /services` · passed 3/3 live tests, ~3609 ms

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

### Cyanobacteria concentrations WFL1 (U.S. EPA Office of Land and Emergency Mana…

`government.usgis_u_s_epa_office_top1.get` · `GET /services/Cyanobacteria_concentrations_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~160 ms

Cyanobacteria concentrations (cells/ml) across Florida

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

### Longleaf Ecological Condition (U.S. EPA Office of Land and Emergency Management)

`government.usgis_u_s_epa_office_top2.get` · `GET /services/Longleaf_Ecological_Condition/FeatureServer/0/query` · passed 3/3 live tests, ~140 ms

Hosted Feature Service for Longleaf Pine Ecosystem Geodatabase v.4. Layers display various canopy, midstory and ground layer condition characteristics.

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

### Florida Conservation Lands (FNAI Managed Areas) (U.S. EPA Office of Land and …

`government.usgis_u_s_epa_office_top3.get` · `GET /services/FL_Conservation_Lands_web/FeatureServer/9/query` · passed 3/3 live tests, ~85 ms

To prepare a comprehensive statewide dataset on managed conservation lands by compiling data from diverse sources, and to make this data set available for public use.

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

`government.usgis_u_s_epa_office_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~92 ms

Get rows from any data layer published by U.S. EPA Office of Land and Emergency Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Cyanobacteria_concentrations_WFL1"` |
| `layer` | yes | integer | `1` |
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
    "service": "Cyanobacteria_concentrations_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

