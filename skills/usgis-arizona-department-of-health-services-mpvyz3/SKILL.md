# Arizona Department of Health Services

Public records and map data published by Arizona Department of Health Services in the United States: Counties65 74, Ground Ambulance Certificate of Necessity (CON) Service Areas in Arizona, State Licensed Medical & Child Care Providers, & Healthcare Facilities….

- **Category:** government
- **Website:** https://services1.arcgis.com/mpVYz37anSdrK4d8/arcgis/rest/services
- **API:** https://services1.arcgis.com/mpVYz37anSdrK4d8/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Arizona Department of Health Services

`government.usgis_arizona_depart_services.list` · `GET /services` · passed 3/3 live tests, ~361 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arizona_depart_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Counties65 74 (Arizona Department of Health Services)

`government.usgis_arizona_depart_top1.get` · `GET /services/Counties65_74/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

counties vaccinating 65 to 74 y.o.'s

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
  "action": "government.usgis_arizona_depart_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ground Ambulance Certificate of Necessity (CON) Service Areas in Arizona (Ari…

`government.usgis_arizona_depart_top2.get` · `GET /services/CONs/FeatureServer/139/query` · passed 3/3 live tests, ~142 ms

This dataset contains a representation of the Certificate of Necessity (CON) service boundaries for ground ambulances in Arizona.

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
  "action": "government.usgis_arizona_depart_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### State Licensed Medical & Child Care Providers, & Healthcare Facilities in Ari…

`government.usgis_arizona_depart_top3.get` · `GET /services/AZLicensedFacilities/FeatureServer/8/query` · passed 3/3 live tests, ~193 ms

This map service consists of medical and childcare providers, and healthcare facilities licensed by the Arizona Department of Health Services. Data is for general reference purposes only. Last updated on February 2025.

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
  "action": "government.usgis_arizona_depart_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Arizona Department of Health Services

`government.usgis_arizona_depart_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Counties65_74"` |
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
  "action": "government.usgis_arizona_depart_rows.get",
  "inputs": {
    "service": "Counties65_74",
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

