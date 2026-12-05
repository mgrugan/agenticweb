# Sauk County Land Information/GIS Department

Public records and map data published by Sauk County Land Information/GIS Department in the United States: Survey Boundary Search, Tax Parcel Labels Search, Building Footprints.

- **Category:** government
- **Website:** https://gis.co.sauk.wi.us/arcgis/rest/services
- **API:** https://gis.co.sauk.wi.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Sauk County Land Information/GIS Depa…

`government.usgis_gis_sauk_wi_us_services.list` · `GET /services` · passed 3/3 live tests, ~49 ms

List the map data services published by Sauk County Land Information/GIS Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_sauk_wi_us_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Survey Boundary Search (Sauk County Land Information/GIS Department)

`government.usgis_gis_sauk_wi_us_top1.get` · `GET /services/Sauk/SurveyBoundaries/MapServer/0/query` · passed 3/3 live tests, ~2034 ms

Used in Sauk County Tax Parcel iFinder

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
  "action": "government.usgis_gis_sauk_wi_us_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Building Footprints (Sauk County Land Information/GIS Department)

`government.usgis_gis_sauk_wi_us_top3.get` · `GET /services/Sauk/BuildingFootprints/MapServer/0/query` · passed 3/3 live tests, ~677 ms

Building polygons for Sauk, Wisconsin. For 1"=100' or (1:1200) source scale mapping (6" GSD imagery): all structures with roofs having a area of 100 square feet or greater are captured from the stereo photography as a polygon. Buildings are delineated by tracing the eave line of the structure for dw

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
  "action": "government.usgis_gis_sauk_wi_us_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.co.sauk.wi.us.

## Not used

- `/services/Sauk/TaxParcelsLabels/MapServer/0/query`: failed live test: site returned an error

