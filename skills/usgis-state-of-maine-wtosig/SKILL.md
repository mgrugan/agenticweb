# State of Maine

Public records and map data published by State of Maine in the United States: Parcels With Assessing Data, Cooks Corner Overlay Zone, Tax Increment Financing TIF Zones.

- **Category:** government
- **Website:** https://services8.arcgis.com/WTosIGSFx8SISAaB/arcgis/rest/services
- **API:** https://services8.arcgis.com/WTosIGSFx8SISAaB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by State of Maine

`government.usgis_state_of_maine_services.list` · `GET /services` · passed 3/3 live tests, ~325 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_state_of_maine_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels With Assessing Data (State of Maine)

`government.usgis_state_of_maine_top1.get` · `GET /services/Parcels_With_Assessing_Data/FeatureServer/25/query` · passed 3/3 live tests, ~86 ms

Parcels with assessing, building, exemptions, and current use data attached. Links to the Vision assessing system also provided.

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
  "action": "government.usgis_state_of_maine_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Cooks Corner Overlay Zone (State of Maine)

`government.usgis_state_of_maine_top2.get` · `GET /services/Cooks_Corner_Impact_Fee/FeatureServer/8/query` · passed 3/3 live tests, ~116 ms

Cooks Corner Overlay Zone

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
  "action": "government.usgis_state_of_maine_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tax Increment Financing TIF Zones (State of Maine)

`government.usgis_state_of_maine_top3.get` · `GET /services/Tax_Increment_Financing_TIF_Zones/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

"Tax increment financing district" means a type of development district, or portion of a district, that uses tax increment financing under State of Maine section 5227. These are the areal extents of the ones in Brunswick.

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
  "action": "government.usgis_state_of_maine_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by State of Maine

`government.usgis_state_of_maine_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels_With_Assessing_Data"` |
| `layer` | yes | integer | `25` |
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
  "action": "government.usgis_state_of_maine_rows.get",
  "inputs": {
    "service": "Parcels_With_Assessing_Data",
    "layer": 25,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

