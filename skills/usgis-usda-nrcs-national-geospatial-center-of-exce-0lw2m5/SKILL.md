# USDA/NRCS - National Geospatial Center of Excellence

Public records and map data published by USDA/NRCS - National Geospatial Center of Excellence in the United States: NYS Watersheds, Boundaries - Cities and Towns, 2023 Stormwater Interactive Map UPDATED WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/0Lw2m57KEotYYFaA/arcgis/rest/services
- **API:** https://services1.arcgis.com/0Lw2m57KEotYYFaA/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by USDA/NRCS - National Geospatial Cente…

`government.usgis_usda_nrcs_nati_services.list` · `GET /services` · passed 3/3 live tests, ~865 ms

List the map data services published by USDA/NRCS - National Geospatial Center of Excellence

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_usda_nrcs_nati_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NYS Watersheds (USDA/NRCS - National Geospatial Center of Excellence)

`government.usgis_usda_nrcs_nati_top1.get` · `GET /services/NYS_Watersheds_WBD/FeatureServer/0/query` · passed 3/3 live tests, ~184 ms

This dataset is a digital hydrologic unit boundary layer, including the Subbasin (8-digit) 4th, Watershed (10-digit) 5th, and Subwatershed (12-digit) 6th level, for the State of New York.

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
  "action": "government.usgis_usda_nrcs_nati_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 2023 Stormwater Interactive Map UPDATED WFL1 (USDA/NRCS - National Geospatial…

`government.usgis_usda_nrcs_nati_top3.get` · `GET /services/2023_Stormwater_Interactive_Map_UPDATED_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~143 ms

2023 Stormwater Interactive Map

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
  "action": "government.usgis_usda_nrcs_nati_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by USDA/NRCS - National Geospatial Cen…

`government.usgis_usda_nrcs_nati_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

Get rows from any data layer published by USDA/NRCS - National Geospatial Center of Excellence

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NYS_Watersheds_WBD"` |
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
  "action": "government.usgis_usda_nrcs_nati_rows.get",
  "inputs": {
    "service": "NYS_Watersheds_WBD",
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

- `/services/CityTownZip/FeatureServer/0/query`: failed live test: site returned an error

