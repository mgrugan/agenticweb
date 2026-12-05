# Otero County Assessor's Office Jemima Melendez

Public records and map data published by Otero County Assessor's Office Jemima Melendez in the United States: Firewise Spring Cleanup, PLSS First Division ExportFeatures.

- **Category:** government
- **Website:** https://services5.arcgis.com/MuetKt2X4gaxiKvl/arcgis/rest/services
- **API:** https://services5.arcgis.com/MuetKt2X4gaxiKvl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Otero County Assessor's Office Jemima…

`government.usgis_otero_county_a_services.list` · `GET /services` · passed 3/3 live tests, ~830 ms

List the map data services published by Otero County Assessor's Office Jemima Melendez

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_otero_county_a_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Firewise Spring Cleanup (Otero County Assessor's Office Jemima Melendez)

`government.usgis_otero_county_a_top1.get` · `GET /services/Firewise_Spring_Cleanup/FeatureServer/4/query` · passed 3/3 live tests, ~114 ms

This layer provides the tax parcels as presented to the New Mexico Taxation and Revenue Department for the 2025 tax year. Ownership is as of approximately February 27, 2025. Due to varying update schedules and state taxation requirements, data may not reflect the most recent ownership, or recent cha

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
  "action": "government.usgis_otero_county_a_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PLSS First Division ExportFeatures (Otero County Assessor's Office Jemima Mel…

`government.usgis_otero_county_a_top2.get` · `GET /services/PLSS_First_Division_ExportFeatures/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

The CADNSDI or the Cadastral Publication Data Standard is the cadastral data component of the NSDI (National Spatial Data Infrastructure). This is the publication guideline for cadastral data that is intended to provide a common format and structure and content for cadastral information that can be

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
  "action": "government.usgis_otero_county_a_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Otero County Assessor's Office Jemi…

`government.usgis_otero_county_a_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~635 ms

Get rows from any data layer published by Otero County Assessor's Office Jemima Melendez

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Firewise_Spring_Cleanup"` |
| `layer` | yes | integer | `4` |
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
  "action": "government.usgis_otero_county_a_rows.get",
  "inputs": {
    "service": "Firewise_Spring_Cleanup",
    "layer": 4,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

