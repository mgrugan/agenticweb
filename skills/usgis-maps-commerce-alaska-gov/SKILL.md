# maps.commerce.alaska.gov

Public records and map data published by maps.commerce.alaska.gov in the United States: Alaska Borough and Census Area Boundaries, School District Contacts, Alaska Native Place Names.

- **Category:** government
- **Website:** https://maps.commerce.alaska.gov/server/rest/services
- **API:** https://maps.commerce.alaska.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.commerce.alaska.gov

`government.usgis_maps_commerce_services.list` · `GET /services` · passed 3/3 live tests, ~101 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_commerce_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Alaska Borough and Census Area Boundaries (maps.commerce.alaska.gov)

`government.usgis_maps_commerce_top1.get` · `GET /services/Community_Related/Community_Locations_and_Boundaries/MapServer/0/query` · passed 3/3 live tests, ~129 ms

Alaska borough and census area boundaries. Data is based on circa 2013 and earlier GIS Layers with periodic updates being performed. Source: Alaska Department of Commerce, Community, and Economic Development Division of Community and Regional Affairs ; US Census Bureau.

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
  "action": "government.usgis_maps_commerce_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### School District Contacts (maps.commerce.alaska.gov)

`government.usgis_maps_commerce_top2.get` · `GET /services/Education_Related/School_District_Contacts/MapServer/0/query` · passed 3/3 live tests, ~107 ms

Alaska school district contact information.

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
  "action": "government.usgis_maps_commerce_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Alaska Native Place Names (maps.commerce.alaska.gov)

`government.usgis_maps_commerce_top3.get` · `GET /services/Community_Related/Community_Overview/MapServer/0/query` · passed 3/3 live tests, ~180 ms

Alaska Native Place Names including translation / pronunciation (if known), Indigenous language source, and audio file of pronunciation if available.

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
  "action": "government.usgis_maps_commerce_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.commerce.alaska.gov.

