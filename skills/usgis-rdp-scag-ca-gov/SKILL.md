# SCAG

Public records and map data published by SCAG in the United States: GeneralPlan poly LA, Airports - SCAG Region, 2019 Annual Land Use (Download in file-GDB format only).

- **Category:** government
- **Website:** https://rdp.scag.ca.gov/mapping/rest/services
- **API:** https://rdp.scag.ca.gov/mapping/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by SCAG

`government.usgis_rdp_scag_ca_services.list` · `GET /services` · passed 3/3 live tests, ~74 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_rdp_scag_ca_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### GeneralPlan poly LA (SCAG)

`government.usgis_rdp_scag_ca_top1.get` · `GET /services/LDX/GeneralPlan_poly_LA/MapServer/0/query` · passed 3/3 live tests, ~908 ms

This is SCAG's 2024 General Plan Land Use at the parcel-level, updated as of May 2025. The dataset will be further reviewed and updated as additional information is released. Please refer to the tables below for data dictionary and SCAG’s land use classification.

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
  "action": "government.usgis_rdp_scag_ca_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Airports - SCAG Region (SCAG)

`government.usgis_rdp_scag_ca_top2.get` · `GET /services/OpenData/Airportpntscag/MapServer/0/query` · passed 3/3 live tests, ~2293 ms

This file has the Airport/Airfield geometric centroids and was produced from the Dynamap(R)/Transportation Airports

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
  "action": "government.usgis_rdp_scag_ca_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 2019 Annual Land Use (Download in file-GDB format only) (SCAG)

`government.usgis_rdp_scag_ca_top3.get` · `GET /services/Housing/2019_Annual_Land_Use_NAD83/MapServer/0/query` · passed 3/3 live tests, ~2481 ms

This is SCAG’s 2019 Annual Land Use (ALU v.2019.2) at the parcel-level, updated as of February 2021. This dataset has been modified to include additional attributes in order to feed SCAG's Housing Parcel Tool (HELPR), V2.0. The dataset will be further reviewed and updated as additional information i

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
  "action": "government.usgis_rdp_scag_ca_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://rdp.scag.ca.gov.

