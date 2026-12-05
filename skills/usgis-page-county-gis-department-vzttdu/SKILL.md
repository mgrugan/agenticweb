# Page County GIS Department

Public records and map data published by Page County GIS Department in the United States: OuterBoundary, PageCoVA Interstates, PageCoParcelsAssessment Pub.

- **Category:** government
- **Website:** https://services1.arcgis.com/vzTTDUcNo7s6eLCJ/arcgis/rest/services
- **API:** https://services1.arcgis.com/vzTTDUcNo7s6eLCJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Page County GIS Department

`government.usgis_page_county_gi_services.list` · `GET /services` · passed 3/3 live tests, ~109 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_page_county_gi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### OuterBoundary (Page County GIS Department)

`government.usgis_page_county_gi_top1.get` · `GET /services/OuterBoundary/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

Page county boundary without towns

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
  "action": "government.usgis_page_county_gi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PageCoVA Interstates (Page County GIS Department)

`government.usgis_page_county_gi_top2.get` · `GET /services/PageCoVA_Interstates/FeatureServer/0/query` · passed 3/3 live tests, ~126 ms

Virginia Interstates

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
  "action": "government.usgis_page_county_gi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PageCoParcelsAssessment Pub (Page County GIS Department)

`government.usgis_page_county_gi_top3.get` · `GET /services/PageCoParcelsAssessment_Pub/FeatureServer/0/query` · passed 3/3 live tests, ~162 ms

Page County parcels data are a reference-use-only product designed showing parcel boundaries in Page County, Virginia, as well as the Town of Luray, the Town of Stanley, and the Town of Shenandoah.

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
  "action": "government.usgis_page_county_gi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Page County GIS Department

`government.usgis_page_county_gi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~72 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"OuterBoundary"` |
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
  "action": "government.usgis_page_county_gi_rows.get",
  "inputs": {
    "service": "OuterBoundary",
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

