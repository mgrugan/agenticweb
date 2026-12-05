# South Dakota Department of Transportation

Public records and map data published by South Dakota Department of Transportation in the United States: SD DOT Roads, Mileage Reference Markers, Bridges and Culverts.

- **Category:** government
- **Website:** https://sdgis.sd.gov/dot/rest/services
- **API:** https://sdgis.sd.gov/dot/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by South Dakota Department of Transporta…

`government.usgis_sdgis_sd_services.list` · `GET /services` · passed 3/3 live tests, ~44 ms

List the map data services published by South Dakota Department of Transportation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_sdgis_sd_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SD DOT Roads (South Dakota Department of Transportation)

`government.usgis_sdgis_sd_top1.get` · `GET /services/TIM/DOT_Local_Roads_viewer/FeatureServer/0/query` · passed 3/3 live tests, ~735 ms

This feature layer is used from DOT's Enterprise. DOT created and maintains the base data. It is set up for offline use.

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
  "action": "government.usgis_sdgis_sd_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Mileage Reference Markers (South Dakota Department of Transportation)

`government.usgis_sdgis_sd_top2.get` · `GET /services/TIM/DOT_MileageReferenceMarkers/FeatureServer/0/query` · passed 3/3 live tests, ~72 ms

Mileage reference markers (MRMs) maintained by the SDDOT along state highways and state frontage roads. Data contains the reference marker as well as roadway mileage data. This dataset is updated monthly by the Office of Inventory Management and Research.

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
  "action": "government.usgis_sdgis_sd_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Bridges and Culverts (South Dakota Department of Transportation)

`government.usgis_sdgis_sd_top3.get` · `GET /services/TIM/DOT_Structures/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

Bridges and culverts along state highways and local roads in South Dakota. Displays structure location and attribute information.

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
  "action": "government.usgis_sdgis_sd_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://sdgis.sd.gov.

