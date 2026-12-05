# Volusia County IT/GIS & Volusia County Property Appraiser's Office

Public records and map data published by Volusia County IT/GIS & Volusia County Property Appraiser's Office in the United States: County Boundary (hosted), Redistricting Plan Changes, Florida Congressional District 6 2 WFL1.

- **Category:** government
- **Website:** https://services.arcgis.com/YvSMAk2zZNXXVujI/arcgis/rest/services
- **API:** https://services.arcgis.com/YvSMAk2zZNXXVujI/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Volusia County IT/GIS & Volusia Count…

`government.usgis_volusia_county_services.list` · `GET /services` · passed 3/3 live tests, ~631 ms

List the map data services published by Volusia County IT/GIS & Volusia County Property Appraiser's Office

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_volusia_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### County Boundary (hosted) (Volusia County IT/GIS & Volusia County Property App…

`government.usgis_volusia_county_top1.get` · `GET /services/CountyBoundary/FeatureServer/5/query` · passed 3/3 live tests, ~214 ms

Authoritative polygon boundary of Volusia County, Florida, derived from the Volusia County Property Appraiser's parcel basemap and formatted to the NENA NG9-1-1 GIS Data Model. Maintained by Volusia County GIS (Information Technology).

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
  "action": "government.usgis_volusia_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Redistricting Plan Changes (Volusia County IT/GIS & Volusia County Property A…

`government.usgis_volusia_county_top2.get` · `GET /services/Redistricting_Plan_Changes_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~120 ms

Redistricting Plan Changes, Individual Districts in each plan, and Current individual Districts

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
  "action": "government.usgis_volusia_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Florida Congressional District 6 2 WFL1 (Volusia County IT/GIS & Volusia Coun…

`government.usgis_volusia_county_top3.get` · `GET /services/Florida_Congressional_District_6__2__WFL1/FeatureServer/2/query` · passed 3/3 live tests, ~137 ms

Web map showing Florida Congressional District 6 in relation to Volusia County, Florida voting precincts and polling locations.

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
  "action": "government.usgis_volusia_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Volusia County IT/GIS & Volusia Cou…

`government.usgis_volusia_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~88 ms

Get rows from any data layer published by Volusia County IT/GIS & Volusia County Property Appraiser's Office

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CountyBoundary"` |
| `layer` | yes | integer | `5` |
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
  "action": "government.usgis_volusia_county_rows.get",
  "inputs": {
    "service": "CountyBoundary",
    "layer": 5,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

