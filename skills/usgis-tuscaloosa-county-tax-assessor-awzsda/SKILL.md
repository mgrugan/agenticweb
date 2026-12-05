# Tuscaloosa County Tax Assessor

Public records and map data published by Tuscaloosa County Tax Assessor in the United States: Parcels hosted on AGOL, NO LONGER CURRENT GridsAndBoundaries2022 DEPRECATED ARCHIVE, NO LONGER CURRENT MileMarkersAndNbrhds2022 DEPRECATED ARCHIVE.

- **Category:** government
- **Website:** https://services.arcgis.com/AWzSDaKZ41uuVges/arcgis/rest/services
- **API:** https://services.arcgis.com/AWzSDaKZ41uuVges/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Tuscaloosa County Tax Assessor

`government.usgis_tuscaloosa_cou_services.list` · `GET /services` · passed 3/3 live tests, ~326 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_tuscaloosa_cou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels hosted on AGOL (Tuscaloosa County Tax Assessor)

`government.usgis_tuscaloosa_cou_top1.get` · `GET /services/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~141 ms

Parcels features with associated attributes, as of 11/23/2026. For general reference purposes only. Does not represent a survey. Data may or may not be current and/or accurate. Data is not survey grade, and is not a guarantee of services, and should not be considered a legal document.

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
  "action": "government.usgis_tuscaloosa_cou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NO LONGER CURRENT GridsAndBoundaries2022 DEPRECATED ARCHIVE (Tuscaloosa Count…

`government.usgis_tuscaloosa_cou_top2.get` · `GET /services/GridsAndBoundaries2022/FeatureServer/0/query` · passed 3/3 live tests, ~132 ms

NO LONGER CURRENT DEPRECATED ARCHIVE E911 map service. NO LONGER CURRENT. DATA IS NOT A GUARANTEE OF SERVICE, OR IS SURVEY GRADE. DATA WILL BE REMOVED WITHOUT NOTICE.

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
  "action": "government.usgis_tuscaloosa_cou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NO LONGER CURRENT MileMarkersAndNbrhds2022 DEPRECATED ARCHIVE (Tuscaloosa Cou…

`government.usgis_tuscaloosa_cou_top3.get` · `GET /services/MileMarkersAndNbrhds2022/FeatureServer/0/query` · passed 3/3 live tests, ~197 ms

NO LONGER CURRENT DEPRECATED ARCHIVE E911 map service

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
  "action": "government.usgis_tuscaloosa_cou_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Tuscaloosa County Tax Assessor

`government.usgis_tuscaloosa_cou_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~85 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels"` |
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
  "action": "government.usgis_tuscaloosa_cou_rows.get",
  "inputs": {
    "service": "Parcels",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

