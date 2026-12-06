# Illinois Department of Transportation

Public records and map data published by Illinois Department of Transportation in the United States: Illinois Jurisdiction, Structures Posted to Restrict Overweight Loads (Legal Loads Only), Permanent Restriction Lines.

- **Category:** government
- **Website:** https://gis1.dot.illinois.gov/arcgis/rest/services
- **API:** https://gis1.dot.illinois.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Illinois Department of Transportation

`government.usgis_gis1_dot_illin_services.list` · `GET /services` · passed 3/3 live tests, ~687 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis1_dot_illin_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Illinois Jurisdiction (Illinois Department of Transportation)

`government.usgis_gis1_dot_illin_top1.get` · `GET /services/AdministrativeData/Jurisdiction/MapServer/0/query` · passed 3/3 live tests, ~197 ms

Illinois Department of Transportation Jurisdiction. This information is used to organize highway information by jurisdictional categories.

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
  "action": "government.usgis_gis1_dot_illin_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Permanent Restriction Lines (Illinois Department of Transportation)

`government.usgis_gis1_dot_illin_top3.get` · `GET /services/GAI/ObstructionsRestrictions/MapServer/10/query` · passed 3/3 live tests, ~199 ms

State roadways where permit loads and other vehicular traffic are restricted due to dimensional restrictions, closed bridges, ferries, or permanent restrictions.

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
  "action": "government.usgis_gis1_dot_illin_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis1.dot.illinois.gov.

## Not used

- `/services/Permits/TruckPermitRoutes/MapServer/10/query`: failed live test: site returned an error

