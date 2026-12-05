# Greene County Ohio

Public records and map data published by Greene County Ohio in the United States: Sections, Sales, Greene CATS Time Points (Blue Line).

- **Category:** government
- **Website:** https://gis.greenecountyohio.gov/webgis2/rest/services
- **API:** https://gis.greenecountyohio.gov/webgis2/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Greene County Ohio

`government.usgis_gis_greenecoun_services.list` · `GET /services` · passed 3/3 live tests, ~238 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_greenecoun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Sections (Greene County Ohio)

`government.usgis_gis_greenecoun_top1.get` · `GET /services/OpenData/OpenData/MapServer/2/query` · passed 3/3 live tests, ~3096 ms

Greene County, Ohio VMS (Virginia Military Survey) and section, town, and range boundaries.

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
  "action": "government.usgis_gis_greenecoun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sales (Greene County Ohio)

`government.usgis_gis_greenecoun_top2.get` · `GET /services/ValueAnalysis/ValueAnalysis/MapServer/18/query` · passed 3/3 live tests, ~268 ms

A feature layer used to store qualified sales, foreclosures, appeals, or a legally binding agreement between two parties, that results in the purchase or transfer of real property.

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
  "action": "government.usgis_gis_greenecoun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Greene CATS Time Points (Blue Line) (Greene County Ohio)

`government.usgis_gis_greenecoun_top3.get` · `GET /services/GreeneCATS/GreeneCATS_Routes/MapServer/9/query` · passed 3/3 live tests, ~258 ms

Greene CATS is a county public transit system operated by the Greene County Transit Board providing safe, reliable, and accessible public transportation in close coordination with the county’s social service agencies, businesses, and local decision-makers. Funding for Greene CATS Public Transit Serv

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
  "action": "government.usgis_gis_greenecoun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.greenecountyohio.gov.

