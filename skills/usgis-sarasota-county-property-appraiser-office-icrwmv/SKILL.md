# Sarasota County Property Appraiser Office

Public records and map data published by Sarasota County Property Appraiser Office in the United States: FutureParcels, WaterDistributionDeviceCollection, 2024Parcels.

- **Category:** government
- **Website:** https://services3.arcgis.com/icrWMv7eBkctFu1f/arcgis/rest/services
- **API:** https://services3.arcgis.com/icrWMv7eBkctFu1f/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Sarasota County Property Appraiser Of…

`government.usgis_sarasota_count_services.list` · `GET /services` · passed 3/3 live tests, ~336 ms

List the map data services published by Sarasota County Property Appraiser Office

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_sarasota_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### FutureParcels (Sarasota County Property Appraiser Office)

`government.usgis_sarasota_count_top1.get` · `GET /services/FutureParcels/FeatureServer/17/query` · passed 3/3 live tests, ~78 ms

Future Parcel Layer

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
  "action": "government.usgis_sarasota_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WaterDistributionDeviceCollection (Sarasota County Property Appraiser Office)

`government.usgis_sarasota_count_top2.get` · `GET /services/WaterDistributionDeviceCollection/FeatureServer/501001/query` · passed 3/3 live tests, ~89 ms

This feature layer collection includes the core water distribution water device layers complete with symbology designed to visualize and identify complex water system components.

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
  "action": "government.usgis_sarasota_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 2024Parcels (Sarasota County Property Appraiser Office)

`government.usgis_sarasota_count_top3.get` · `GET /services/2024Parcels/FeatureServer/24/query` · passed 3/3 live tests, ~71 ms

Final 2024 Parcel Layer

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
  "action": "government.usgis_sarasota_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Sarasota County Property Appraiser …

`government.usgis_sarasota_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~42 ms

Get rows from any data layer published by Sarasota County Property Appraiser Office

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"FutureParcels"` |
| `layer` | yes | integer | `17` |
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
  "action": "government.usgis_sarasota_count_rows.get",
  "inputs": {
    "service": "FutureParcels",
    "layer": 17,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

