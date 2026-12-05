# Orange County Property Appraiser's Office

Public records and map data published by Orange County Property Appraiser's Office in the United States: PIP Base Map WFL1, OBT Master Planned Area Parcels March2025, FDOE Opportunity Zones.

- **Category:** government
- **Website:** https://services9.arcgis.com/Coh0NSz67sSPGxui/arcgis/rest/services
- **API:** https://services9.arcgis.com/Coh0NSz67sSPGxui/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Orange County Property Appraiser's Of…

`government.usgis_orange_county_services.list` · `GET /services` · passed 3/3 live tests, ~125 ms

List the map data services published by Orange County Property Appraiser's Office

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_orange_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PIP Base Map WFL1 (Orange County Property Appraiser's Office)

`government.usgis_orange_county_top1.get` · `GET /services/PIP_Base_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~86 ms

Property Information Portal Basemap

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
  "action": "government.usgis_orange_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OBT Master Planned Area Parcels March2025 (Orange County Property Appraiser's…

`government.usgis_orange_county_top2.get` · `GET /services/OBT_Master_Planned_Area_Parcels_March2025/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

Parcels boundaries with attribute fields sourced from Orange County Property Appraiser, City of Orlando GIS Data Hub, and GAI Consultants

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
  "action": "government.usgis_orange_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FDOE Opportunity Zones (Orange County Property Appraiser's Office)

`government.usgis_orange_county_top3.get` · `GET /services/FDOE_Opportunity_Zones/FeatureServer/0/query` · passed 3/3 live tests, ~83 ms

Florida Department of Economic Opportunity Opportunity Zones in the OBTNext Master Plan project area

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
  "action": "government.usgis_orange_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Orange County Property Appraiser's …

`government.usgis_orange_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

Get rows from any data layer published by Orange County Property Appraiser's Office

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PIP_Base_Map_WFL1"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_orange_county_rows.get",
  "inputs": {
    "service": "PIP_Base_Map_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

