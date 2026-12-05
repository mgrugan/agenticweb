# Rhode Island Emergency Management Agency

Public records and map data published by Rhode Island Emergency Management Agency in the United States: RIZoningAtlas1016 WFL1, 100 Year Flood Zones, One to Three Feet SLR.

- **Category:** government
- **Website:** https://services1.arcgis.com/CjMORKCN9JBntrcv/arcgis/rest/services
- **API:** https://services1.arcgis.com/CjMORKCN9JBntrcv/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Rhode Island Emergency Management Agency

`government.usgis_rhode_island_e_services.list` · `GET /services` · passed 3/3 live tests, ~157 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_rhode_island_e_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### RIZoningAtlas1016 WFL1 (Rhode Island Emergency Management Agency)

`government.usgis_rhode_island_e_top1.get` · `GET /services/RIZoningAtlas1016_WFL1/FeatureServer/2/query` · passed 3/3 live tests, ~135 ms

RIZoningAtlas1016 WFL1, published by Rhode Island Emergency Management Agency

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
  "action": "government.usgis_rhode_island_e_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 100 Year Flood Zones (Rhode Island Emergency Management Agency)

`government.usgis_rhode_island_e_top2.get` · `GET /services/100_Year_Flood_Zones/FeatureServer/1/query` · passed 3/3 live tests, ~84 ms

The FIRM is the basis for floodplain management, mitigation, and insurance activities for the National Flood Insurance Program (NFIP). Insurance applications include enforcement of the mandatory purchase requirement of the Flood Disaster Protection Act, which "... requires the purchase of flood insu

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
  "action": "government.usgis_rhode_island_e_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### One to Three Feet SLR (Rhode Island Emergency Management Agency)

`government.usgis_rhode_island_e_top3.get` · `GET /services/One_to_Three_Feet_SLR/FeatureServer/1/query` · passed 3/3 live tests, ~77 ms

STORMTOOLS Mean Higher-High Water (MHHW) surfaces were developed for Narragansett Bay including the addition of 1, 3, 5, 7, and 10 feet of Sea Level Rise (SLR).These coastal inundation modeling results can be used by state government and local communities to identify flooding risks and develop mitig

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
  "action": "government.usgis_rhode_island_e_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Rhode Island Emergency Management A…

`government.usgis_rhode_island_e_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

Get rows from any data layer published by Rhode Island Emergency Management Agency

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"RIZoningAtlas1016_WFL1"` |
| `layer` | yes | integer | `2` |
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
  "action": "government.usgis_rhode_island_e_rows.get",
  "inputs": {
    "service": "RIZoningAtlas1016_WFL1",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

