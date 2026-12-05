# AVANGRID GIS and Data Solutions

Public records and map data published by AVANGRID GIS and Data Solutions in the United States: HostingCapacity DCirc NYSEG RGE APR272018, MaineElectric, HostingCapacity DCirc NYSEG RGE 2 1 D2 9282018.

- **Category:** government
- **Website:** https://services.arcgis.com/c0HK6TaWF3mGiNhc/arcgis/rest/services
- **API:** https://services.arcgis.com/c0HK6TaWF3mGiNhc/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by AVANGRID GIS and Data Solutions

`government.usgis_avangrid_gis_a_services.list` · `GET /services` · passed 3/3 live tests, ~185 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_avangrid_gis_a_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### HostingCapacity DCirc NYSEG RGE APR272018 (AVANGRID GIS and Data Solutions)

`government.usgis_avangrid_gis_a_top1.get` · `GET /services/HostingCapacity_DCirc_NYSEG_RGE_APR272018/FeatureServer/0/query` · passed 3/3 live tests, ~171 ms

RG&E and NYSEG Hosting Capacity Feature Service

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
  "action": "government.usgis_avangrid_gis_a_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MaineElectric (AVANGRID GIS and Data Solutions)

`government.usgis_avangrid_gis_a_top2.get` · `GET /services/MaineElectric/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

Cellular coverage required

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
  "action": "government.usgis_avangrid_gis_a_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HostingCapacity DCirc NYSEG RGE 2 1 D2 9282018 (AVANGRID GIS and Data Solutions)

`government.usgis_avangrid_gis_a_top3.get` · `GET /services/HostingCapacity_DCirc_NYSEG_RGE_2_1_D2_9282018/FeatureServer/0/query` · passed 3/3 live tests, ~134 ms

HC Data Review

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
  "action": "government.usgis_avangrid_gis_a_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by AVANGRID GIS and Data Solutions

`government.usgis_avangrid_gis_a_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~233 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"HostingCapacity_DCirc_NYSEG_RGE_APR272018"` |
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
  "action": "government.usgis_avangrid_gis_a_rows.get",
  "inputs": {
    "service": "HostingCapacity_DCirc_NYSEG_RGE_APR272018",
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

