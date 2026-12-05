# Ohio DOT

Public records and map data published by Ohio DOT in the United States: ODA H2Ohio counties, Ohio EPA H2Ohio Infrastructure Projects, OEPA H2Ohio Lead Projects.

- **Category:** government
- **Website:** https://services2.arcgis.com/dPMsmH8HlhhfDWQu/arcgis/rest/services
- **API:** https://services2.arcgis.com/dPMsmH8HlhhfDWQu/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Ohio DOT

`government.usgis_ohio_dot_dpmsm_services.list` · `GET /services` · passed 3/3 live tests, ~256 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ohio_dot_dpmsm_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ODA H2Ohio counties (Ohio DOT)

`government.usgis_ohio_dot_dpmsm_top1.get` · `GET /services/ODA_H2Ohio_counties/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

ODA Counties for H2Ohio story map with BMP data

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
  "action": "government.usgis_ohio_dot_dpmsm_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ohio EPA H2Ohio Infrastructure Projects (Ohio DOT)

`government.usgis_ohio_dot_dpmsm_top2.get` · `GET /services/Ohio_EPA_H2Ohio_Projects/FeatureServer/4/query` · passed 3/3 live tests, ~99 ms

Geospatial data showing locations and details of Ohio EPA-funded H2Ohio water infrastructure projects across Ohio counties.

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
  "action": "government.usgis_ohio_dot_dpmsm_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OEPA H2Ohio Lead Projects (Ohio DOT)

`government.usgis_ohio_dot_dpmsm_top3.get` · `GET /services/OEPA_H2Ohio_Lead_Projects/FeatureServer/2/query` · passed 3/3 live tests, ~96 ms

OEPA H2Ohio Lead projects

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
  "action": "government.usgis_ohio_dot_dpmsm_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Ohio DOT

`government.usgis_ohio_dot_dpmsm_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~57 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ODA_H2Ohio_counties"` |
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
  "action": "government.usgis_ohio_dot_dpmsm_rows.get",
  "inputs": {
    "service": "ODA_H2Ohio_counties",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

