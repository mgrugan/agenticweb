# location.cabarruscounty.us

Public records and map data published by location.cabarruscounty.us in the United States: Parcels, Contours2017 4ft, Addresses.

- **Category:** government
- **Website:** https://location.cabarruscounty.us/arcgisservices/rest/services
- **API:** https://location.cabarruscounty.us/arcgisservices/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by location.cabarruscounty.us

`government.usgis_location_cabar_services.list` · `GET /services` · passed 3/3 live tests, ~157 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_location_cabar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels (location.cabarruscounty.us)

`government.usgis_location_cabar_top1.get` · `GET /services/OpenData/Tax_Parcels/MapServer/1/query` · passed 3/3 live tests, ~1119 ms

Parcel boundary polygons representing property and land records within Cabarrus County, North Carolina, for use in property research, planning, development review, and mapping.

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
  "action": "government.usgis_location_cabar_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Contours2017 4ft (location.cabarruscounty.us)

`government.usgis_location_cabar_top2.get` · `GET /services/OpenData/Contours/MapServer/5/query` · passed 3/3 live tests, ~1095 ms

(NEW)4-foot contour lines representing detailed elevation patterns across Cabarrus County, North Carolina, for use in topographic reference, terrain analysis, planning, and mapping.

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
  "action": "government.usgis_location_cabar_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Addresses (location.cabarruscounty.us)

`government.usgis_location_cabar_top3.get` · `GET /services/OpenData/Addresses/MapServer/0/query` · passed 3/3 live tests, ~773 ms

Point locations representing address records throughout Cabarrus County, North Carolina, for use in property lookup, geocoding, mapping, and land records reference.(Updated Regularly)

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
  "action": "government.usgis_location_cabar_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://location.cabarruscounty.us.

