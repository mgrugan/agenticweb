# Josh Conrad (City of Lakewood - Dept. of Engineering - GIS Technician)

Public records and map data published by Josh Conrad (City of Lakewood - Dept. of Engineering - GIS Technician) in the United States: HistoricDesignation MixedUse, City of Lakewood Public Works Project Outlook Map, Address Points.

- **Category:** government
- **Website:** https://services5.arcgis.com/tH1j0ErvAo6IVI7r/arcgis/rest/services
- **API:** https://services5.arcgis.com/tH1j0ErvAo6IVI7r/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Josh Conrad (City of Lakewood - Dept.…

`government.usgis_josh_conrad_ci_services.list` · `GET /services` · passed 3/3 live tests, ~901 ms

List the map data services published by Josh Conrad (City of Lakewood - Dept. of Engineering - GIS Technician)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_josh_conrad_ci_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### HistoricDesignation MixedUse (Josh Conrad (City of Lakewood - Dept. of Engine…

`government.usgis_josh_conrad_ci_top1.get` · `GET /services/HistoricDesignation_MixedUse/FeatureServer/0/query` · passed 3/3 live tests, ~201 ms

Parcels classified as "Local" or "National" designation as well as whether or not the parcel is deemed "Mixed Use".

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
  "action": "government.usgis_josh_conrad_ci_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City of Lakewood Public Works Project Outlook Map (Josh Conrad (City of Lakew…

`government.usgis_josh_conrad_ci_top2.get` · `GET /services/Improvement_Project_Outlook/FeatureServer/0/query` · passed 3/3 live tests, ~729 ms

Map showing all Enbridge energy gas main replacement, road resurfacing, watermain replacement, sewer improvement, pavement marking, and other City of Lakewood Public Works improvement projects through 2026.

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
  "action": "government.usgis_josh_conrad_ci_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Address Points (Josh Conrad (City of Lakewood - Dept. of Engineering - GIS Te…

`government.usgis_josh_conrad_ci_top3.get` · `GET /services/AddressPoints/FeatureServer/0/query` · passed 3/3 live tests, ~156 ms

Address point layer for the City of Lakewood (Ohio).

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
  "action": "government.usgis_josh_conrad_ci_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Josh Conrad (City of Lakewood - Dep…

`government.usgis_josh_conrad_ci_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~127 ms

Get rows from any data layer published by Josh Conrad (City of Lakewood - Dept. of Engineering - GIS Technician)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"HistoricDesignation_MixedUse"` |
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
  "action": "government.usgis_josh_conrad_ci_rows.get",
  "inputs": {
    "service": "HistoricDesignation_MixedUse",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

