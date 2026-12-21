# Source: NOAA

Public records and map data published by Source: NOAA in the United States: Biomes, Microsoft Buildings Footprint Training Data with Heights, Florida County Boundaries.

- **Category:** government
- **Website:** https://services.arcgis.com/P3ePLMYs2RVChkJx/arcgis/rest/services
- **API:** https://services.arcgis.com/P3ePLMYs2RVChkJx/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Source: NOAA

`government.usgis_source_noaa_p3_services.list` · `GET /services` · passed 3/3 live tests, ~3681 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_source_noaa_p3_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Biomes (Source: NOAA)

`government.usgis_source_noaa_p3_top1.get` · `GET /services/Resolve_Ecoregions/FeatureServer/0/query` · passed 3/3 live tests, ~30 ms

Use this 2017 map layer from RESOLVE to visualize the characteristics of Earth’s biomes, such as forests, grasslands, mangroves, and ice.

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
  "action": "government.usgis_source_noaa_p3_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Microsoft Buildings Footprint Training Data with Heights (Source: NOAA)

`government.usgis_source_noaa_p3_top2.get` · `GET /services/MS_Buildings_Training_Data_with_Heights/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

Eight million building footprints with heights collected and shared as part of the Microsoft Building Footprint Deep Learning Project.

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
  "action": "government.usgis_source_noaa_p3_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Florida County Boundaries (Source: NOAA)

`government.usgis_source_noaa_p3_top3.get` · `GET /services/USA_Boundaries_2023/FeatureServer/0/query` · passed 3/3 live tests, ~33 ms

This Feature Service is a subset of ESRI's USA Counties Layer that has been filtered for counties in the state of Florida. It provides detailed county boundary data for the United States alongside current and historical population statistics to support demographic and administrative analyses.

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
  "action": "government.usgis_source_noaa_p3_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Source: NOAA

`government.usgis_source_noaa_p3_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~11 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Resolve_Ecoregions"` |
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
  "action": "government.usgis_source_noaa_p3_rows.get",
  "inputs": {
    "service": "Resolve_Ecoregions",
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

