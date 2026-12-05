# City of Pasadena Open Data Site

Public records and map data published by City of Pasadena Open Data Site in the United States: Pasadena CA COVID-19 Cases, Parking Permit Kiosks, NeighAssocCommunityResources.

- **Category:** government
- **Website:** https://services2.arcgis.com/zNjnZafDYCAJAbN0/arcgis/rest/services
- **API:** https://services2.arcgis.com/zNjnZafDYCAJAbN0/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Pasadena Open Data Site

`government.usgis_city_of_pasade_services.list` · `GET /services` · passed 3/3 live tests, ~1216 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_pasade_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Pasadena CA COVID-19 Cases (City of Pasadena Open Data Site)

`government.usgis_city_of_pasade_top1.get` · `GET /services/PasadenaCACOVID19Cases/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

Pasadena CA COVID-19 case information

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
  "action": "government.usgis_city_of_pasade_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parking Permit Kiosks (City of Pasadena Open Data Site)

`government.usgis_city_of_pasade_top2.get` · `GET /services/Parking_Permit_Kiosks/FeatureServer/0/query` · passed 3/3 live tests, ~129 ms

Kiosk Locations throughout the City where temporary overnight and daytime parking exemptions may be purchased.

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
  "action": "government.usgis_city_of_pasade_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NeighAssocCommunityResources (City of Pasadena Open Data Site)

`government.usgis_city_of_pasade_top3.get` · `GET /services/NeighAssocCommunityResources/FeatureServer/0/query` · passed 3/3 live tests, ~153 ms

Location of Community Resources and Neighborhood Associations within Pasadena, CA.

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
  "action": "government.usgis_city_of_pasade_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Pasadena Open Data Site

`government.usgis_city_of_pasade_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PasadenaCACOVID19Cases"` |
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
  "action": "government.usgis_city_of_pasade_rows.get",
  "inputs": {
    "service": "PasadenaCACOVID19Cases",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

