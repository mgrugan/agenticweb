# California Natural Resource Agency

Public records and map data published by California Natural Resource Agency in the United States: CA Nature Regions undissolved WebMer, 30x30 Ecoregions, Ca. 4th Climate Change Assessment Regions.

- **Category:** government
- **Website:** https://services8.arcgis.com/JFYbogndXme7ddg8/arcgis/rest/services
- **API:** https://services8.arcgis.com/JFYbogndXme7ddg8/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California Natural Resource Agency

`government.usgis_california_nat_services.list` · `GET /services` · passed 3/3 live tests, ~185 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_california_nat_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CA Nature Regions undissolved WebMer (California Natural Resource Agency)

`government.usgis_california_nat_top1.get` · `GET /services/CA_Nature_Regions_undissolved_WebMer/FeatureServer/0/query` · passed 3/3 live tests, ~759 ms

Regional, county, and terrestrial/marine boundaries for the California Nature project and its support for Executive Order N-82-20 including California 30x30, Climate Smart Land Strategies, and equitable access to open space. This version is stored in Web Mercator.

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
  "action": "government.usgis_california_nat_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 30x30 Ecoregions (California Natural Resource Agency)

`government.usgis_california_nat_top2.get` · `GET /services/USDA_Ecoregion_Sections_07_3__California/FeatureServer/0/query` · passed 3/3 live tests, ~740 ms

The 2007 (Goudey) version of the Baileys USDA Ecoregion Sections.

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
  "action": "government.usgis_california_nat_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ca. 4th Climate Change Assessment Regions (California Natural Resource Agency)

`government.usgis_california_nat_top3.get` · `GET /services/CA_Nature_Regions/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

Regional boundaries for the California Nature project and its support for Executive Order N-82-20 including California 30x30, Climate Smart Land Strategies, and equitable access to open space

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
  "action": "government.usgis_california_nat_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by California Natural Resource Agency

`government.usgis_california_nat_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~45 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CA_Nature_Regions_undissolved_WebMer"` |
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
  "action": "government.usgis_california_nat_rows.get",
  "inputs": {
    "service": "CA_Nature_Regions_undissolved_WebMer",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

