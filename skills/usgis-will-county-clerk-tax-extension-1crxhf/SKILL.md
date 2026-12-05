# Will County Clerk Tax Extension

Public records and map data published by Will County Clerk Tax Extension in the United States: UPRR Rail Lines, UPRRInquiriesLayer, UPRRProjects.

- **Category:** government
- **Website:** https://services6.arcgis.com/1CRXHFTS6IXyoxl5/arcgis/rest/services
- **API:** https://services6.arcgis.com/1CRXHFTS6IXyoxl5/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Will County Clerk Tax Extension

`government.usgis_will_county_cl_services.list` · `GET /services` · passed 3/3 live tests, ~305 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_will_county_cl_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### UPRR Rail Lines (Will County Clerk Tax Extension)

`government.usgis_will_county_cl_top1.get` · `GET /services/UPRR_Rail_Lines/FeatureServer/0/query` · passed 3/3 live tests, ~165 ms

This feature service is for use my UPRR IPP, NEID, their consulting firms, and agencies/industries coordinating projects with UPRR. It is to communicate appropriate POC territories amont other details relating to UPRR Coordination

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
  "action": "government.usgis_will_county_cl_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### UPRRInquiriesLayer (Will County Clerk Tax Extension)

`government.usgis_will_county_cl_top2.get` · `GET /services/UPRRInquiriesLayer/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

All UPRR Inquiry Locations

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
  "action": "government.usgis_will_county_cl_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### UPRRProjects (Will County Clerk Tax Extension)

`government.usgis_will_county_cl_top3.get` · `GET /services/UPRRProjects/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

All UPRR Project Locations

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
  "action": "government.usgis_will_county_cl_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Will County Clerk Tax Extension

`government.usgis_will_county_cl_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~138 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"UPRR_Rail_Lines"` |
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
  "action": "government.usgis_will_county_cl_rows.get",
  "inputs": {
    "service": "UPRR_Rail_Lines",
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

