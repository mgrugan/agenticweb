# gis.eea.mass.gov

Public records and map data published by gis.eea.mass.gov in the United States: Protected and Recreational OpenSpace Polygons, Protected and Recreational OpenSpace Boundaries (arcs).

- **Category:** government
- **Website:** https://gis.eea.mass.gov/server/rest/services
- **API:** https://gis.eea.mass.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.eea.mass.gov

`government.usgis_gis_eea_mass_services.list` · `GET /services` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_eea_mass_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Protected and Recreational OpenSpace Polygons (gis.eea.mass.gov)

`government.usgis_gis_eea_mass_top1.get` · `GET /services/Protected_and_Recreational_OpenSpace_Polygons/FeatureServer/0/query` · passed 3/3 live tests, ~216 ms

Conservation lands and outdoor recreational facilities in Massachusetts. Last updated: November 29, 2026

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
  "action": "government.usgis_gis_eea_mass_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Protected and Recreational OpenSpace Boundaries (arcs) (gis.eea.mass.gov)

`government.usgis_gis_eea_mass_top2.get` · `GET /services/Protected_and_Recreational_OpenSpace_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~298 ms

Lines that represent boundaries of the polygons. These arcs are coded as being coincident with other map features (town boundary, stream, etc.). Last updated November 29, 2026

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
  "action": "government.usgis_gis_eea_mass_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by gis.eea.mass.gov

`government.usgis_gis_eea_mass_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~194 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Protected_and_Recreational_OpenSpace_Polygons"` |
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
  "action": "government.usgis_gis_eea_mass_rows.get",
  "inputs": {
    "service": "Protected_and_Recreational_OpenSpace_Polygons",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.eea.mass.gov.

