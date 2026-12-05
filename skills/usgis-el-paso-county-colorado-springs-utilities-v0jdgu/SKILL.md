# El Paso County/Colorado Springs Utilities

Public records and map data published by El Paso County/Colorado Springs Utilities in the United States: Council District Viewer Layers, MMTransit 2023, CSFD Chipping Program.

- **Category:** government
- **Website:** https://services1.arcgis.com/V0JDguEsaeBdf94U/arcgis/rest/services
- **API:** https://services1.arcgis.com/V0JDguEsaeBdf94U/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by El Paso County/Colorado Springs Utili…

`government.usgis_el_paso_county_services.list` · `GET /services` · passed 3/3 live tests, ~297 ms

List the map data services published by El Paso County/Colorado Springs Utilities

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_el_paso_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Council District Viewer Layers (El Paso County/Colorado Springs Utilities)

`government.usgis_el_paso_county_top1.get` · `GET /services/Council_District_Viewer_Layers/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

Web Layer item composed of Council Districts and County Enclaves layers uploaded by ArcPro for use in the Council District Viewer instant app.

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
  "action": "government.usgis_el_paso_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CSFD Chipping Program (El Paso County/Colorado Springs Utilities)

`government.usgis_el_paso_county_top3.get` · `GET /services/CSFD_Chipping_Program/FeatureServer/0/query` · passed 3/3 live tests, ~262 ms

CSFD Chipping Program Map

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
  "action": "government.usgis_el_paso_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by El Paso County/Colorado Springs Uti…

`government.usgis_el_paso_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~109 ms

Get rows from any data layer published by El Paso County/Colorado Springs Utilities

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Council_District_Viewer_Layers"` |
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
  "action": "government.usgis_el_paso_county_rows.get",
  "inputs": {
    "service": "Council_District_Viewer_Layers",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/MMTransit_2023/FeatureServer/0/query`: failed live test: site returned an error

