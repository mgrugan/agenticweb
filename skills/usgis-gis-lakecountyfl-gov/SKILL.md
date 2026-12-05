# Lake County Property Appraiser

Public records and map data published by Lake County Property Appraiser in the United States: County Boundary, Florida Counties.

- **Category:** government
- **Website:** https://gis.lakecountyfl.gov/lakegis/rest/services
- **API:** https://gis.lakecountyfl.gov/lakegis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Lake County Property Appraiser

`government.usgis_gis_lakecounty_services.list` · `GET /services` · passed 3/3 live tests, ~109 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_lakecounty_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### County Boundary (Lake County Property Appraiser)

`government.usgis_gis_lakecounty_top1.get` · `GET /services/OpenData/OpenData1/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

Jurisdictional boundary of Lake County, FL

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
  "action": "government.usgis_gis_lakecounty_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Florida Counties (Lake County Property Appraiser)

`government.usgis_gis_lakecounty_top2.get` · `GET /services/InteractiveMap/MapServer/4/query` · passed 3/3 live tests, ~111 ms

State of Florida Counties excluding Lake County.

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
  "action": "government.usgis_gis_lakecounty_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.lakecountyfl.gov.

