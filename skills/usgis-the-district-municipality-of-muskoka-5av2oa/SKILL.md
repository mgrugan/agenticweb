# The District Municipality of Muskoka

Public records and map data published by The District Municipality of Muskoka in the United States: IWM Wetland Hybrid, IWM Watercourse, District DRT Phase 1.2 Service Area.

- **Category:** government
- **Website:** https://services1.arcgis.com/5Av2OaC0epjp7wD3/arcgis/rest/services
- **API:** https://services1.arcgis.com/5Av2OaC0epjp7wD3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by The District Municipality of Muskoka

`government.usgis_the_district_m_services.list` · `GET /services` · passed 3/3 live tests, ~177 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_the_district_m_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### IWM Wetland Hybrid (The District Municipality of Muskoka)

`government.usgis_the_district_m_top1.get` · `GET /services/IWM_Wetland_Hybrid/FeatureServer/7/query` · passed 3/3 live tests, ~110 ms

Using the wetlands created from the systems land cover, a deep learning approach was utilized to classify wetland extents into community classes to facilitate mapping of wetland extent and type. Landcover predictions were also used to extract wetland features. Refer to section 2.1.1.1.2 in the Ph. 2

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
  "action": "government.usgis_the_district_m_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### IWM Watercourse (The District Municipality of Muskoka)

`government.usgis_the_district_m_top2.get` · `GET /services/IWM_Watercourse/FeatureServer/0/query` · passed 3/3 live tests, ~155 ms

Land cover data for the Muskoka River Watershed - Watercourses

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
  "action": "government.usgis_the_district_m_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### District DRT Phase 1.2 Service Area (The District Municipality of Muskoka)

`government.usgis_the_district_m_top3.get` · `GET /services/District_DRT_Phase_1_2_Service_Area/FeatureServer/0/query` · passed 3/3 live tests, ~131 ms

District DRT Phase 1.2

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
  "action": "government.usgis_the_district_m_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by The District Municipality of Muskoka

`government.usgis_the_district_m_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~110 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"IWM_Wetland_Hybrid"` |
| `layer` | yes | integer | `7` |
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
  "action": "government.usgis_the_district_m_rows.get",
  "inputs": {
    "service": "IWM_Wetland_Hybrid",
    "layer": 7,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

