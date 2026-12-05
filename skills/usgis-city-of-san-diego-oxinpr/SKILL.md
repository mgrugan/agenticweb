# City of San Diego

Public records and map data published by City of San Diego in the United States: DSD PIC Layers, DSD PIC ESA ASBS PropA, December Nights Breaking News Survey results.

- **Category:** government
- **Website:** https://services.arcgis.com/oxInpRhVIBxlo4pO/arcgis/rest/services
- **API:** https://services.arcgis.com/oxInpRhVIBxlo4pO/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of San Diego

`government.usgis_city_of_san_di_services.list` · `GET /services` · passed 3/3 live tests, ~433 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_san_di_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### DSD PIC Layers (City of San Diego)

`government.usgis_city_of_san_di_top1.get` · `GET /services/DSD_PIC_Layers/FeatureServer/0/query` · passed 3/3 live tests, ~123 ms

City of San Diego layers to support DSD parcel information checklist. Includes Watershed, Environmentally Sensitive Area and Special Biological Significance areas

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
  "action": "government.usgis_city_of_san_di_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DSD PIC ESA ASBS PropA (City of San Diego)

`government.usgis_city_of_san_di_top2.get` · `GET /services/DSD_PIC_ESA_ASBS_PropA/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

Hosted feature service for DSD Parcel Information Checklist, including layers for Environmentally Sensitive Areas, Watershed and Proposition A lands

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
  "action": "government.usgis_city_of_san_di_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### December Nights Breaking News Survey results (City of San Diego)

`government.usgis_city_of_san_di_top3.get` · `GET /services/survey123_ef5a9850bc8549729875aef77e494757_results/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

Public Hosted View Layer for "Breaking News" shown in the top of the December Nights Mobile Experience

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
  "action": "government.usgis_city_of_san_di_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of San Diego

`government.usgis_city_of_san_di_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~120 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"DSD_PIC_Layers"` |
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
  "action": "government.usgis_city_of_san_di_rows.get",
  "inputs": {
    "service": "DSD_PIC_Layers",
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

