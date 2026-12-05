# Syracuse Police Department

Public records and map data published by Syracuse Police Department in the United States: Syracuse Parcel Map (2025 Q4), Syracuse Parcel Map (2024 Q4), Crime Data 2022 - Part 1 Offenses (With Lat / Long Info).

- **Category:** government
- **Website:** https://services6.arcgis.com/bdPqSfflsdgFRVVM/arcgis/rest/services
- **API:** https://services6.arcgis.com/bdPqSfflsdgFRVVM/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Syracuse Police Department

`government.usgis_syracuse_polic_services.list` · `GET /services` · passed 3/3 live tests, ~467 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_syracuse_polic_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Syracuse Parcel Map (2025 Q4) (Syracuse Police Department)

`government.usgis_syracuse_polic_top1.get` · `GET /services/QPD_2026_01_26_L1_ODP_view/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

Parcel file reflecting all tax map parcels in the City of Syracuse joined to parcel-level data from multiple city departments including Assessment (property type, parcel dimensions, ownership information, year built), Water (water activity), Neighborhood and Business Development (Code Enforcement mo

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
  "action": "government.usgis_syracuse_polic_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Crime Data 2022 - Part 1 Offenses (With Lat / Long Info) (Syracuse Police Dep…

`government.usgis_syracuse_polic_top3.get` · `GET /services/2022_Part_1_Crimes_Geocoded_Locator/FeatureServer/0/query` · passed 3/3 live tests, ~70 ms

Most recent data from Part 1 Crimes. Updated on 1/13/2023.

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
  "action": "government.usgis_syracuse_polic_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Syracuse Police Department

`government.usgis_syracuse_polic_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"QPD_2026_01_26_L1_ODP_view"` |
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
  "action": "government.usgis_syracuse_polic_rows.get",
  "inputs": {
    "service": "QPD_2026_01_26_L1_ODP_view",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services/QPD_2025_01_02_L1_ODP/FeatureServer/0/query`: failed live test: site returned an error

