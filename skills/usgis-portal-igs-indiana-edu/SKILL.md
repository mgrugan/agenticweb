# Indiana Geological and Water Survey (IGWS)

Public records and map data published by Indiana Geological and Water Survey (IGWS) in the United States: Surficial Unconsolidated Thickness Contours, Indiana Landslide Inventory, Bedrock Geology.

- **Category:** government
- **Website:** https://portal.igs.indiana.edu/arcgis/rest/services
- **API:** https://portal.igs.indiana.edu/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Indiana Geological and Water Survey (…

`government.usgis_portal_igs_ind_services.list` · `GET /services` · passed 3/3 live tests, ~248 ms

List the map data services published by Indiana Geological and Water Survey (IGWS)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_portal_igs_ind_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Surficial Unconsolidated Thickness Contours (Indiana Geological and Water Sur…

`government.usgis_portal_igs_ind_top1.get` · `GET /services/Surficial_Unconsolidated_Thickness_Contours/FeatureServer/0/query` · passed 3/3 live tests, ~623 ms

This data set was created with the purpose of providing a high resolution version of unconsolidated sediment thickness data for Indiana.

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
  "action": "government.usgis_portal_igs_ind_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Indiana Landslide Inventory (Indiana Geological and Water Survey (IGWS))

`government.usgis_portal_igs_ind_top2.get` · `GET /services/Landslide_Inventory/FeatureServer/0/query` · passed 3/3 live tests, ~1030 ms

Indiana Landslide Inventory, published by Indiana Geological and Water Survey (IGWS)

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
  "action": "government.usgis_portal_igs_ind_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Bedrock Geology (Indiana Geological and Water Survey (IGWS))

`government.usgis_portal_igs_ind_top3.get` · `GET /services/Bedrock_Geol_MM48_IN/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

BEDROCK_GEOL_MM48_IN was created to provide a digital coverage of the bedrock geology of the state of Indiana, suitable for use in a GIS, from a preexisting published paper map (Gray, H.H., Ault, C.H., and Keller, S.J., 1987, Bedrock Geologic Map of Indiana, Indiana Geological Survey Miscellaneous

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
  "action": "government.usgis_portal_igs_ind_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Indiana Geological and Water Survey…

`government.usgis_portal_igs_ind_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~707 ms

Get rows from any data layer published by Indiana Geological and Water Survey (IGWS)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Surficial_Unconsolidated_Thickness_Contours"` |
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
  "action": "government.usgis_portal_igs_ind_rows.get",
  "inputs": {
    "service": "Surficial_Unconsolidated_Thickness_Contours",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://portal.igs.indiana.edu.

