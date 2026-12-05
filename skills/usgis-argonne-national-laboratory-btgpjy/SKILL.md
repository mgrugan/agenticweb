# Argonne National Laboratory

Public records and map data published by Argonne National Laboratory in the United States: HECHMS HIW HIZ, DR4652NM - Wildfire Perimeters, Electric power transmission lines NM.

- **Category:** government
- **Website:** https://services3.arcgis.com/btGPJYeJkAc5Bpuh/arcgis/rest/services
- **API:** https://services3.arcgis.com/btGPJYeJkAc5Bpuh/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Argonne National Laboratory

`government.usgis_argonne_nation_services.list` · `GET /services` · passed 3/3 live tests, ~126 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_argonne_nation_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### HECHMS HIW HIZ (Argonne National Laboratory)

`government.usgis_argonne_nation_top1.get` · `GET /services/HECHMS_WFL1/FeatureServer/2/query` · passed 3/3 live tests, ~96 ms

Hydrologic modeling data from Argonne National Laboratory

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
  "action": "government.usgis_argonne_nation_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DR4652NM - Wildfire Perimeters (Argonne National Laboratory)

`government.usgis_argonne_nation_top2.get` · `GET /services/Wildfire_Perimeters__DR_4652_NM_/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

New Mexico Wildfires Flooding, Mudflows and straight -line winds. Declaration date: May 4, 2022. Incident period: April 5-July 23, 2022.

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
  "action": "government.usgis_argonne_nation_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Electric power transmission lines NM (Argonne National Laboratory)

`government.usgis_argonne_nation_top3.get` · `GET /services/Electric_power_transmission_lines_NM/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

Data Source: HIFLD DHS for the State of New Mexico.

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
  "action": "government.usgis_argonne_nation_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Argonne National Laboratory

`government.usgis_argonne_nation_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"HECHMS_WFL1"` |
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
  "action": "government.usgis_argonne_nation_rows.get",
  "inputs": {
    "service": "HECHMS_WFL1",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

