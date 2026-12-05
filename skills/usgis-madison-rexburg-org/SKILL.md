# madison.rexburg.org

Public records and map data published by madison.rexburg.org in the United States: Madison County Parcels (Live), City Limits.

- **Category:** government
- **Website:** https://madison.rexburg.org/mrgis/rest/services
- **API:** https://madison.rexburg.org/mrgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by madison.rexburg.org

`government.usgis_madison_rexbur_services.list` · `GET /services` · passed 3/3 live tests, ~1133 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_madison_rexbur_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Madison County Parcels (Live) (madison.rexburg.org)

`government.usgis_madison_rexbur_top1.get` · `GET /services/Data/Parcels/MapServer/0/query` · passed 3/3 live tests, ~841 ms

This data is a depiction of approximate parcel boundaries within Madison County, Idaho. The parcels are formatted to match the Idaho "Parcel Data Exchange Standard". The data is in a "NAD 1983 State Plane, Idaho East Zone (US Feet)" coordinate syst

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
  "action": "government.usgis_madison_rexbur_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Limits (madison.rexburg.org)

`government.usgis_madison_rexbur_top2.get` · `GET /services/Data/CityLimit3/MapServer/0/query` · passed 3/3 live tests, ~139 ms

Madison County, Rexburg and Sugar City Limits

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
  "action": "government.usgis_madison_rexbur_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://madison.rexburg.org.

