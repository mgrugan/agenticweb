# Cook County GIS

Public records and map data published by Cook County GIS in the United States: Cook County Commissioner District - Current, Rabies Vaccine and Microchip Clinics, Right-of-Way.

- **Category:** government
- **Website:** https://gis.cookcountyil.gov/traditional/rest/services
- **API:** https://gis.cookcountyil.gov/traditional/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Cook County GIS

`government.usgis_gis_cookcounty_services.list` · `GET /services` · passed 3/3 live tests, ~124 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_cookcounty_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Cook County Commissioner District - Current (Cook County GIS)

`government.usgis_gis_cookcounty_top1.get` · `GET /services/politicalBoundary/MapServer/1/query` · passed 3/3 live tests, ~102 ms

The purpose of this dataset is to indicate the boundary of each Commissioner district in Cook County, Illinois. These boundaries are based off of Census 2020 geographies, were adopted September 23, 2021, and will go into effect on December 5, 2022.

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
  "action": "government.usgis_gis_cookcounty_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Rabies Vaccine and Microchip Clinics (Cook County GIS)

`government.usgis_gis_cookcounty_top2.get` · `GET /services/rabiesClinicRO/MapServer/0/query` · passed 3/3 live tests, ~127 ms

Rabies vaccine and microchip clinic locations for 2024 given by Cook County Animal and Rabies Control.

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
  "action": "government.usgis_gis_cookcounty_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Right-of-Way (Cook County GIS)

`government.usgis_gis_cookcounty_top3.get` · `GET /services/clerkCadastre/MapServer/0/query` · passed 3/3 live tests, ~92 ms

Right-of-Way boundaries in Cook County, Illinois include rights-of-way for roads, railroads, and utilities.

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
  "action": "government.usgis_gis_cookcounty_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.cookcountyil.gov.

