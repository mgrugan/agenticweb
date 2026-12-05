# City of Atlanta Department of Parks & Recreation (DPR) GIS

Public records and map data published by City of Atlanta Department of Parks & Recreation (DPR) GIS in the United States: City of Atlanta 2026 Parks, Neighborhood Reinvestment Initiatives, DPR COA Ecosystems 20260202.

- **Category:** government
- **Website:** https://services6.arcgis.com/QmEXbya2dRd48yU4/arcgis/rest/services
- **API:** https://services6.arcgis.com/QmEXbya2dRd48yU4/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Atlanta Department of Parks &…

`government.usgis_city_of_atlant_services.list` · `GET /services` · passed 3/3 live tests, ~770 ms

List the map data services published by City of Atlanta Department of Parks & Recreation (DPR) GIS

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_atlant_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City of Atlanta 2026 Parks (City of Atlanta Department of Parks & Recreation …

`government.usgis_city_of_atlant_top1.get` · `GET /services/City_of_Atlanta_Parks/FeatureServer/9/query` · passed 3/3 live tests, ~1203 ms

Official layer detailing parkland and greenspace owned and managed by the City of Atlanta Department of Parks & Recreation (DPR).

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
  "action": "government.usgis_city_of_atlant_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Neighborhood Reinvestment Initiatives (City of Atlanta Department of Parks & …

`government.usgis_city_of_atlant_top2.get` · `GET /services/Neighborhood_Reinvestment_Initiatives/FeatureServer/0/query` · passed 3/3 live tests, ~94 ms

This layer identifies parks located within designated Neighborhood Reinvestment Initiative (NRI) areas in Atlanta, Georgia. The dataset supports planning, equity analysis, community investment strategies, and public engagement efforts by highlighting park access and recreational assets within target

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
  "action": "government.usgis_city_of_atlant_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DPR COA Ecosystems 20260202 (City of Atlanta Department of Parks & Recreation…

`government.usgis_city_of_atlant_top3.get` · `GET /services/DPR_COA_Ecosystems_20260202/FeatureServer/0/query` · passed 3/3 live tests, ~123 ms

Vegetation community boundaries of City of Atlanta-owned natural areas.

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
  "action": "government.usgis_city_of_atlant_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Atlanta Department of Parks…

`government.usgis_city_of_atlant_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~52 ms

Get rows from any data layer published by City of Atlanta Department of Parks & Recreation (DPR) GIS

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"City_of_Atlanta_Parks"` |
| `layer` | yes | integer | `9` |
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
  "action": "government.usgis_city_of_atlant_rows.get",
  "inputs": {
    "service": "City_of_Atlanta_Parks",
    "layer": 9,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

