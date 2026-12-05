# WAFWA Lesser Prairie-Chicken Interstate Working Group

Public records and map data published by WAFWA Lesser Prairie-Chicken Interstate Working Group in the United States: LPC Crucial Habitat (CHAT), LPC Estimated Occupied Range & Ecoregions.

- **Category:** government
- **Website:** https://ags.wafwa-gis.org/arcgis/rest/services
- **API:** https://ags.wafwa-gis.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by WAFWA Lesser Prairie-Chicken Intersta…

`government.usgis_ags_wafwa_gis_services.list` · `GET /services` · passed 3/3 live tests, ~30 ms

List the map data services published by WAFWA Lesser Prairie-Chicken Interstate Working Group

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ags_wafwa_gis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### LPC Crucial Habitat (CHAT) (WAFWA Lesser Prairie-Chicken Interstate Working G…

`government.usgis_ags_wafwa_gis_top1.get` · `GET /services/SGP-CHAT/LPC_RWP_CHAT_Categories/FeatureServer/1/query` · passed 3/3 live tests, ~124 ms

The Crucial Habitat Assessment Tool (CHAT) was created by a coalition of state wildlife agencies to provide information on Lesser Prairie Chicken (LPC) habitat to help facilitate the WAFWA LPC Range-wide Conservation Plan.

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
  "action": "government.usgis_ags_wafwa_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LPC Estimated Occupied Range & Ecoregions (WAFWA Lesser Prairie-Chicken Inter…

`government.usgis_ags_wafwa_gis_top2.get` · `GET /services/SGP-CHAT/LPC_EOR/FeatureServer/1/query` · passed 3/3 live tests, ~118 ms

Estimated Occupied Range (EOR) and Ecoregions of the lesser prairie-chicken (Tympanuchus pallidicinctus,"LPC").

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
  "action": "government.usgis_ags_wafwa_gis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://ags.wafwa-gis.org.

