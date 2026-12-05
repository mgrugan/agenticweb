# California Geological Survey

Public records and map data published by California Geological Survey in the United States: CA Tsunami Hazard Area, CA Tsunami Hazard Line, CA Tsunami Hazard Area Brochure.

- **Category:** government
- **Website:** https://services2.arcgis.com/zr3KAIbsRSUyARHG/arcgis/rest/services
- **API:** https://services2.arcgis.com/zr3KAIbsRSUyARHG/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California Geological Survey

`government.usgis_california_geo_services.list` · `GET /services` · passed 3/3 live tests, ~629 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_california_geo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CA Tsunami Hazard Area (California Geological Survey)

`government.usgis_california_geo_top1.get` · `GET /services/CA_Tsunami_Hazard_Area/FeatureServer/0/query` · passed 3/3 live tests, ~58 ms

This Tsunami Hazard Area is prepared to assist cities and counties in identifying their exposure to tsunami hazards. It is intended for local jurisdictional, coastal evacuation planning uses only. This map and these data, and the information presented herein, are not legal documents and do not meet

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
  "action": "government.usgis_california_geo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CA Tsunami Hazard Line (California Geological Survey)

`government.usgis_california_geo_top2.get` · `GET /services/CA_Tsunami_Hazard_Line/FeatureServer/0/query` · passed 3/3 live tests, ~67 ms

This Tsunami Hazard Line is prepared to assist cities and counties in identifying their exposure to tsunami hazards. It is intended for local jurisdictional, coastal evacuation planning uses only. This map and these data, and the information presented herein, are not legal documents and do not meet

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
  "action": "government.usgis_california_geo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CA Tsunami Hazard Area Brochure (California Geological Survey)

`government.usgis_california_geo_top3.get` · `GET /services/CA_Tsunami_Hazard_Area_Brochure/FeatureServer/0/query` · passed 3/3 live tests, ~62 ms

These data were created by the California Geological Survey to represent the area of interest shown on the Tsunami Evacuation pdfs and meant to be used in the CGS’s Information Warehouse only.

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
  "action": "government.usgis_california_geo_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by California Geological Survey

`government.usgis_california_geo_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~71 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CA_Tsunami_Hazard_Area"` |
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
  "action": "government.usgis_california_geo_rows.get",
  "inputs": {
    "service": "CA_Tsunami_Hazard_Area",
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

