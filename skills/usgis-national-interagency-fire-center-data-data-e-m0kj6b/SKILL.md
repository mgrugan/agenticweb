# National Interagency Fire Center data.Data edited by CUSP GIS

Public records and map data published by National Interagency Fire Center data.Data edited by CUSP GIS in the United States: ArkansasRiverBasinHUC2 CO, CO InteragencyFirePerimeterHistory, Annual Report 2019 Basemap WFL1.

- **Category:** government
- **Website:** https://services9.arcgis.com/m0KJ6BUXY5Mauo2J/arcgis/rest/services
- **API:** https://services9.arcgis.com/m0KJ6BUXY5Mauo2J/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by National Interagency Fire Center data…

`government.usgis_national_inter_services.list` · `GET /services` · passed 3/3 live tests, ~940 ms

List the map data services published by National Interagency Fire Center data.Data edited by CUSP GIS

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_national_inter_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ArkansasRiverBasinHUC2 CO (National Interagency Fire Center data.Data edited …

`government.usgis_national_inter_top1.get` · `GET /services/ArkansasRiverBasinHUC2_CO/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

The intent of defining Hydrologic Units (HU) within the Watershed Boundary Dataset is to establish a base-line drainage boundary framework, accounting for all...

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
  "action": "government.usgis_national_inter_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CO InteragencyFirePerimeterHistory (National Interagency Fire Center data.Dat…

`government.usgis_national_inter_top2.get` · `GET /services/CO_InteragencyFirePerimeterHistory/FeatureServer/0/query` · passed 3/3 live tests, ~167 ms

Final wildfire perimeters from authoritative agency datasets. Updated through calendar year 2018 on 2020-03-31. Data maintained by the Wildland Fire Management...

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
  "action": "government.usgis_national_inter_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Annual Report 2019 Basemap WFL1 (National Interagency Fire Center data.Data e…

`government.usgis_national_inter_top3.get` · `GET /services/Annual_Report_2019_Basemap_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

Basemap for use in the 2019 Annual Report Story map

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
  "action": "government.usgis_national_inter_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by National Interagency Fire Center da…

`government.usgis_national_inter_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~619 ms

Get rows from any data layer published by National Interagency Fire Center data.Data edited by CUSP GIS

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ArkansasRiverBasinHUC2_CO"` |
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
  "action": "government.usgis_national_inter_rows.get",
  "inputs": {
    "service": "ArkansasRiverBasinHUC2_CO",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

