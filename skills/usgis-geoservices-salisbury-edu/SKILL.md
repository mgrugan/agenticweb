# geoservices.salisbury.edu

Public records and map data published by geoservices.salisbury.edu in the United States: MDOT SHA Hurricane Florence Models - Inundated Parcels, MDOT SHA Hurricane Florence Models - Roadway Inundation, MDOT SHA Roadway Inundation - Hazard Vulnerabi….

- **Category:** government
- **Website:** https://geoservices.salisbury.edu/arcgis/rest/services
- **API:** https://geoservices.salisbury.edu/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by geoservices.salisbury.edu

`government.usgis_geoservices_sa_services.list` · `GET /services` · passed 3/3 live tests, ~402 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_geoservices_sa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MDOT SHA Hurricane Florence Models - Inundated Parcels (geoservices.salisbury…

`government.usgis_geoservices_sa_top1.get` · `GET /services/MD_Florence/MD_inundatedParcels_nonSFHA_FLOR/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

MDOT SHA Hurricane Florence Models - Inundated Parcels consists of polygon geometric features which represent property parcels throughout the State of Maryland predicted to be impacted by storm surge during an event similar to Hurricane Florence.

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
  "action": "government.usgis_geoservices_sa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MDOT SHA Hurricane Florence Models - Roadway Inundation (geoservices.salisbur…

`government.usgis_geoservices_sa_top2.get` · `GET /services/MD_Florence/MD_roadSegments_FLOR/MapServer/0/query` · passed 3/3 live tests, ~145 ms

MDOT SHA Hurricane Florence Model - Roadway Inundation data consists of linear features showing the geographic extent of predicted storm surge impacts to roadways throughout the State of Maryland during an event similar to Hurricane Florence (2018).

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
  "action": "government.usgis_geoservices_sa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MDOT SHA Roadway Inundation - Hazard Vulnerability Index (HVI) - 2050 Mean Se…

`government.usgis_geoservices_sa_top3.get` · `GET /services/MD_MeanSeaLevel_2050/HazardVulnerabilityIndex_04_PercentAnnualChance/FeatureServer/0/query` · passed 3/3 live tests, ~85 ms

MDOT SHA Roadway Inundation - Hazard Vulnerability Index (HVI) - 2050 Mean Sea Level - 4% Annual Chance (25-Year Storm) consists of linear geometric features which represent the geographic location & extent of roadway segments throughout the State of Maryland that are impacted by the 2050 Mean Sea L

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
  "action": "government.usgis_geoservices_sa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://geoservices.salisbury.edu.

