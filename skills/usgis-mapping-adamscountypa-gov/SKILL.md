# mapping.adamscountypa.gov

Public records and map data published by mapping.adamscountypa.gov in the United States: Street Centerline, Parcel Owners, Proposed Parcels.

- **Category:** government
- **Website:** https://mapping.adamscountypa.gov/arcgis/rest/services
- **API:** https://mapping.adamscountypa.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by mapping.adamscountypa.gov

`government.usgis_mapping_adamsc_services.list` · `GET /services` · passed 3/3 live tests, ~454 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mapping_adamsc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Street Centerline (mapping.adamscountypa.gov)

`government.usgis_mapping_adamsc_top1.get` · `GET /services/AGOL/Streets/MapServer/103/query` · passed 3/3 live tests, ~185 ms

Street centerline of Adams County, PA.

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
  "action": "government.usgis_mapping_adamsc_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcel Owners (mapping.adamscountypa.gov)

`government.usgis_mapping_adamsc_top2.get` · `GET /services/AGOL/Parcel_Owners/MapServer/0/query` · passed 3/3 live tests, ~654 ms

Parcel boundaries in Adams County, PA.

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
  "action": "government.usgis_mapping_adamsc_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://mapping.adamscountypa.gov.

## Not used

- `/services/AGOL/Address_Parcels/MapServer/0/query`: failed live test: site returned an error

