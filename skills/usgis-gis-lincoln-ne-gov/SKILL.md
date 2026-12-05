# gis.lincoln.ne.gov

Public records and map data published by gis.lincoln.ne.gov in the United States: CorrectionsPop, CorrectionsCharges, Trails - On Street Bike Routes.

- **Category:** government
- **Website:** https://gis.lincoln.ne.gov/public/rest/services
- **API:** https://gis.lincoln.ne.gov/public/rest
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.lincoln.ne.gov

`government.usgis_gis_lincoln_ne_services.list` · `GET /services` · passed 3/3 live tests, ~128 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_lincoln_ne_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CorrectionsPop (gis.lincoln.ne.gov)

`government.usgis_gis_lincoln_ne_top1.get` · `GET /services/Corrections/CorrectionsPopulation/FeatureServer/2/query` · passed 3/3 live tests, ~138 ms

This service contains information about the population of Lancaster County Corrections and Community Corrections. This service up updated daily and is intended to be used in a public facing dashboard.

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
  "action": "government.usgis_gis_lincoln_ne_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CorrectionsCharges (gis.lincoln.ne.gov)

`government.usgis_gis_lincoln_ne_top2.get` · `GET /services/Corrections/CorrectionsPopulation/MapServer/2/query` · passed 3/3 live tests, ~92 ms

A list of the charges of current detainees held by Lancaster County Corrections.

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
  "action": "government.usgis_gis_lincoln_ne_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Trails - On Street Bike Routes (gis.lincoln.ne.gov)

`government.usgis_gis_lincoln_ne_top3.get` · `GET /services/Planning/BikeLayers/MapServer/0/query` · passed 3/3 live tests, ~119 ms

An on-street bicycle route is a road or a series of roads identified for bicycle use due to lower volumes of traffic such as residential or collector streets.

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
  "action": "government.usgis_gis_lincoln_ne_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.lincoln.ne.gov.

