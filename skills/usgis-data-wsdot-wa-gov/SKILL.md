# Washington State Department of Transportation

Public records and map data published by Washington State Department of Transportation in the United States: WSDOT - Park and Ride, WSDOT - Regions (1:24K), WSDOT - Fish Passage US v. WA Case Area Boundary.

- **Category:** government
- **Website:** https://data.wsdot.wa.gov/arcgis/rest/services
- **API:** https://data.wsdot.wa.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Washington State Department of Transp…

`government.usgis_data_wsdot_wa_services.list` · `GET /services` · passed 3/3 live tests, ~82 ms

List the map data services published by Washington State Department of Transportation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_data_wsdot_wa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WSDOT - Park and Ride (Washington State Department of Transportation)

`government.usgis_data_wsdot_wa_top1.get` · `GET /services/Shared/TransitData/MapServer/1/query` · passed 3/3 live tests, ~3106 ms

Park and ride locations and capacities for the State of Washington.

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
  "action": "government.usgis_data_wsdot_wa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WSDOT - Regions (1:24K) (Washington State Department of Transportation)

`government.usgis_data_wsdot_wa_top2.get` · `GET /services/Shared/PoliAdminBndryData/MapServer/0/query` · passed 3/3 live tests, ~132 ms

This data set is used as a reference layer for Geographic Information Systems at the Washington State Department of Transportation. Recommended scale is 1:24,000.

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
  "action": "government.usgis_data_wsdot_wa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WSDOT - Fish Passage US v. WA Case Area Boundary (Washington State Department…

`government.usgis_data_wsdot_wa_top3.get` · `GET /services/Shared/FishPassageData/MapServer/0/query` · passed 3/3 live tests, ~108 ms

This feature class shows the extent of the case area in US v. WA.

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
  "action": "government.usgis_data_wsdot_wa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://data.wsdot.wa.gov.

