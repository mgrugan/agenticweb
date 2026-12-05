# maps.planogis.org

Public records and map data published by maps.planogis.org in the United States: TransferStations, RecyclingFacilities, Green Businesses - Hotel.

- **Category:** government
- **Website:** https://maps.planogis.org/arcgiswad/rest/services
- **API:** https://maps.planogis.org/arcgiswad/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.planogis.org

`government.usgis_maps_planogis_services.list` · `GET /services` · passed 3/3 live tests, ~40 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_planogis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TransferStations (maps.planogis.org)

`government.usgis_maps_planogis_top1.get` · `GET /services/Sustainability/TransferStations/FeatureServer/0/query` · passed 3/3 live tests, ~1024 ms

Do-It-Yourself Disposal locations and hours.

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
  "action": "government.usgis_maps_planogis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### RecyclingFacilities (maps.planogis.org)

`government.usgis_maps_planogis_top2.get` · `GET /services/Sustainability/RecyclingFacilities/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

Recycling Drop Off Locations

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
  "action": "government.usgis_maps_planogis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Green Businesses - Hotel (maps.planogis.org)

`government.usgis_maps_planogis_top3.get` · `GET /services/GreenBusiness/GreenBusinesses_Hotel/FeatureServer/0/query` · passed 3/3 live tests, ~3023 ms

Green Businesses - Hotel Layer for Map Tour (non-editable)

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
  "action": "government.usgis_maps_planogis_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.planogis.org.

