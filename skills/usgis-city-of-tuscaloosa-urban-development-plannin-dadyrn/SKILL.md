# City of Tuscaloosa. Urban Development. Planning Division.

Public records and map data published by City of Tuscaloosa. Urban Development. Planning Division. in the United States: Tuscaloosa Administrative Areas, City School Point Locations, Tuscaloosa City Sewer System.

- **Category:** government
- **Website:** https://services1.arcgis.com/DADyRNMb7tdzKmmq/arcgis/rest/services
- **API:** https://services1.arcgis.com/DADyRNMb7tdzKmmq/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Tuscaloosa Administrative Areas (City of Tuscaloosa. Urban Development. Plann…

`government.usgis_city_of_tuscal_top1.get` · `GET /services/Tuscaloosa_Administrative_Areas/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

This web service contains Administrative Districts of Tuscaloosa City. This includes Tuscaloosa City's Municipal Boundaries (aka City Limits), Council Districts, Planning Jurisdiction, and Police/Inspection Jurisdiction. Last updated 12/04/2026 by LH.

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
  "action": "government.usgis_city_of_tuscal_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City School Point Locations (City of Tuscaloosa. Urban Development. Planning …

`government.usgis_city_of_tuscal_top2.get` · `GET /services/City_School_Point_Locations_2019_2020/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

This non-editable feature service depicts the 2022-2023 City School locations and the Tuscaloosa City Schools Central Support Office. Last updated: 7/2022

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
  "action": "government.usgis_city_of_tuscal_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tuscaloosa City Sewer System (City of Tuscaloosa. Urban Development. Planning…

`government.usgis_city_of_tuscal_top3.get` · `GET /services/Tuscaloosa_City_Sewer_System/FeatureServer/0/query` · passed 3/3 live tests, ~129 ms

This view-only feature service represents the City of Tuscaloosa, AL Sanitary Sewer System. This layer contains geographic asset information such as sewer manholes, control valves and lift station locations. "For General Reference Only". Last published/updated by WJ on 12/4/2026.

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
  "action": "government.usgis_city_of_tuscal_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Tuscaloosa. Urban Developme…

`government.usgis_city_of_tuscal_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~43 ms

Get rows from any data layer published by City of Tuscaloosa. Urban Development. Planning Division.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Tuscaloosa_Administrative_Areas"` |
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
  "action": "government.usgis_city_of_tuscal_rows.get",
  "inputs": {
    "service": "Tuscaloosa_Administrative_Areas",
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

## Not used

- `/services`: failed live test: unstable response shape

