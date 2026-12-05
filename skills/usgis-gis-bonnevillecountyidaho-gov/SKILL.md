# gis.bonnevillecountyidaho.gov

Public records and map data published by gis.bonnevillecountyidaho.gov in the United States: Bonneville Tax Code Areas 2026, East Idaho Regional Sewer District Boundary.

- **Category:** government
- **Website:** https://gis.bonnevillecountyidaho.gov/hosted/rest/services
- **API:** https://gis.bonnevillecountyidaho.gov/hosted/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.bonnevillecountyidaho.gov

`government.usgis_gis_bonneville_services.list` · `GET /services` · passed 3/3 live tests, ~81 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_bonneville_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Bonneville Tax Code Areas 2026 (gis.bonnevillecountyidaho.gov)

`government.usgis_gis_bonneville_top1.get` · `GET /services/Hosted/Bonneville_Tax_Code_Areas_2026/FeatureServer/0/query` · passed 3/3 live tests, ~595 ms

Bonneville Tax Code Areas 2026, published by gis.bonnevillecountyidaho.gov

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
  "action": "government.usgis_gis_bonneville_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### East Idaho Regional Sewer District Boundary (gis.bonnevillecountyidaho.gov)

`government.usgis_gis_bonneville_top2.get` · `GET /services/Hosted/East_Idaho_Regional_Sewer_District_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~47 ms

Boundary for the East Idaho Regional Sewer District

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
  "action": "government.usgis_gis_bonneville_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.bonnevillecountyidaho.gov.

