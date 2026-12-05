# Southern California Association of Governments

Public records and map data published by Southern California Association of Governments in the United States: City Boundaries – SCAG Region, Protected Open Space Areas – SCAG Region, Bike Routes – SCAG Region.

- **Category:** government
- **Website:** https://maps.scag.ca.gov/scaggis/rest/services
- **API:** https://maps.scag.ca.gov/scaggis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Southern California Association of Go…

`government.usgis_maps_scag_ca_services.list` · `GET /services` · passed 3/3 live tests, ~80 ms

List the map data services published by Southern California Association of Governments

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_scag_ca_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Boundaries – SCAG Region (Southern California Association of Governments)

`government.usgis_maps_scag_ca_top1.get` · `GET /services/OpenData/City_Boundaries/MapServer/0/query` · passed 3/3 live tests, ~87 ms

2019 city boundary data contains the boundaries of 191 cities and 6 county unincorporated areas in the SCAG Region, originally obtained from the local agency formation commissions (LAFCOs).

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
  "action": "government.usgis_maps_scag_ca_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Protected Open Space Areas – SCAG Region (Southern California Association of …

`government.usgis_maps_scag_ca_top2.get` · `GET /services/OpenData/CPADHoldingsboundaryscag/MapServer/0/query` · passed 3/3 live tests, ~473 ms

CPAD is suitable for a wide range of planning, assessment, analysis and display purposes. CPAD should not be used as the basis for regulatory, legal or other specific governmental actions. Read the CPAD Data Disclaimer for more information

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
  "action": "government.usgis_maps_scag_ca_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Bike Routes – SCAG Region (Southern California Association of Governments)

`government.usgis_maps_scag_ca_top3.get` · `GET /services/OpenData/BikeRoutelinescag/MapServer/0/query` · passed 3/3 live tests, ~168 ms

The SCAG Regional Bikeway Shapefile (RBS) contains proposed and existing bikeways, defined by class, within the six-county SCAG region. The main purpose of the RBS is to be used for active transportation planning. The SCAG RBS can be used to analyze and visualize existing and proposed bikeways throu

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
  "action": "government.usgis_maps_scag_ca_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.scag.ca.gov.

