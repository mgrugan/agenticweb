# Gaston County Tax Office

Public records and map data published by Gaston County Tax Office in the United States: KM Parcel Master, KM CensusBlocks, Gaston County Parcels.

- **Category:** government
- **Website:** https://services6.arcgis.com/2mzSgEVuNJwBvEDM/arcgis/rest/services
- **API:** https://services6.arcgis.com/2mzSgEVuNJwBvEDM/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Gaston County Tax Office

`government.usgis_gaston_county_services.list` · `GET /services` · passed 3/3 live tests, ~149 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gaston_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### KM Parcel Master (Gaston County Tax Office)

`government.usgis_gaston_county_top1.get` · `GET /services/KM_Parcel_Master/FeatureServer/33/query` · passed 3/3 live tests, ~154 ms

Master parcel feature class of parcel information and polygons of both Cleveland and Gaston counties. Effective as of 3/3/2025. Changes adopted March 3/3/2025. Includes new TBD Zoning class.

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
  "action": "government.usgis_gaston_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### KM CensusBlocks (Gaston County Tax Office)

`government.usgis_gaston_county_top2.get` · `GET /services/KM_CensusBlocks/FeatureServer/8/query` · passed 3/3 live tests, ~128 ms

Last updated on 06/13/2024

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
  "action": "government.usgis_gaston_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Gaston County Parcels (Gaston County Tax Office)

`government.usgis_gaston_county_top3.get` · `GET /services/Gaston_County_Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~202 ms

It's purpose is to display the parcels boundaries geographically. Data as of Fall 2020. Better attribute table.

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
  "action": "government.usgis_gaston_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Gaston County Tax Office

`government.usgis_gaston_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~51 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"KM_Parcel_Master"` |
| `layer` | yes | integer | `33` |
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
  "action": "government.usgis_gaston_county_rows.get",
  "inputs": {
    "service": "KM_Parcel_Master",
    "layer": 33,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

