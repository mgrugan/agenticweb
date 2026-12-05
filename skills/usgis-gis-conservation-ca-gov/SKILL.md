# California Division of Land Resource Protection

Public records and map data published by California Division of Land Resource Protection in the United States: California Williamson Act Enrollment 2024, California Williamson Act Enrollment 2025, California Williamson Act Enrollment 2023.

- **Category:** government
- **Website:** https://gis.conservation.ca.gov/server/rest/services
- **API:** https://gis.conservation.ca.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California Division of Land Resource …

`government.usgis_gis_conservati_services.list` · `GET /services` · passed 3/3 live tests, ~80 ms

List the map data services published by California Division of Land Resource Protection

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_conservati_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### California Williamson Act Enrollment 2024 (California Division of Land Resour…

`government.usgis_gis_conservati_top1.get` · `GET /services/DLRP/CaliforniaWilliamsonActEnrollment_2024/FeatureServer/3/query` · passed 3/3 live tests, ~838 ms

This Feature Service depicts Williamson Act enrollment within the participating jurisdiction. Data is supplied by the participating jurisdiction and represents their most current submitted data for the year reflected in the title.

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
  "action": "government.usgis_gis_conservati_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### California Williamson Act Enrollment 2025 (California Division of Land Resour…

`government.usgis_gis_conservati_top2.get` · `GET /services/DLRP/CaliforniaWilliamsonActEnrollment_2025/FeatureServer/7/query` · passed 3/3 live tests, ~148 ms

This Feature Service depicts Williamson Act enrollment within the participating jurisdiction. Data is supplied by the participating jurisdiction and represents their most current submitted data for the year reflected in the title.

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
  "action": "government.usgis_gis_conservati_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### California Williamson Act Enrollment 2023 (California Division of Land Resour…

`government.usgis_gis_conservati_top3.get` · `GET /services/DLRP/CaliforniaWilliamsonActEnrollment_2023/FeatureServer/3/query` · passed 3/3 live tests, ~553 ms

The Map Service depicts Williamson Act enrollment within the participating jurisdiction. Data is supplied by the participating jurisdiction and represents their most current submitted data for the year reflected in the title.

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
  "action": "government.usgis_gis_conservati_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.conservation.ca.gov.

