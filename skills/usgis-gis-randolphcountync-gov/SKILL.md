# gis.randolphcountync.gov

Public records and map data published by gis.randolphcountync.gov in the United States: LawIncidentsOff, Randolph County Municipalities, LawIncidents 14days.

- **Category:** government
- **Website:** https://gis.randolphcountync.gov/arcgis/rest/services
- **API:** https://gis.randolphcountync.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.randolphcountync.gov

`government.usgis_gis_randolphco_services.list` · `GET /services` · passed 3/3 live tests, ~66 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_randolphco_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### LawIncidentsOff (gis.randolphcountync.gov)

`government.usgis_gis_randolphco_top1.get` · `GET /services/Sheriff/LawIncidentsOff/MapServer/0/query` · passed 3/3 live tests, ~64 ms

Law Incidents for RCSO with Offense Codes and IBR Groups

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
  "action": "government.usgis_gis_randolphco_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Randolph County Municipalities (gis.randolphcountync.gov)

`government.usgis_gis_randolphco_top2.get` · `GET /services/PW/PW_ParcelMap/FeatureServer/0/query` · passed 3/3 live tests, ~64 ms

Areas representing Randolph County, NC Municipalities.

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
  "action": "government.usgis_gis_randolphco_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LawIncidents 14days (gis.randolphcountync.gov)

`government.usgis_gis_randolphco_top3.get` · `GET /services/Sheriff/LawIncidents_14days/FeatureServer/0/query` · passed 3/3 live tests, ~66 ms

Law Incidents for the last 14 days.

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
  "action": "government.usgis_gis_randolphco_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.randolphcountync.gov.

