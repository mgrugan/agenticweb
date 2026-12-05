# California Department of Transportation (Caltrans)

Public records and map data published by California Department of Transportation (Caltrans) in the United States: State Highway Network Postmiles Tenth, Climate Vulnerability and Risk Assessment Wildfire Risk, California All Public Roads Network.

- **Category:** government
- **Website:** https://caltrans-gis.dot.ca.gov/arcgis/rest/services
- **API:** https://caltrans-gis.dot.ca.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California Department of Transportati…

`government.usgis_caltrans_gis_d_services.list` · `GET /services` · passed 3/3 live tests, ~79 ms

List the map data services published by California Department of Transportation (Caltrans)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_caltrans_gis_d_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### State Highway Network Postmiles Tenth (California Department of Transportatio…

`government.usgis_caltrans_gis_d_top1.get` · `GET /services/CHhighway/SHN_Postmiles_Tenth/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

Postmiles is used to display postmile locations on a digital map display, or to query for the purposes of finding a specific location reference by county, route, and postmile. Postmiles are coded with the district, county, route, postmile prefix (if any), postmile, and postmile suffix (if any). The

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
  "action": "government.usgis_caltrans_gis_d_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Climate Vulnerability and Risk Assessment Wildfire Risk (California Departmen…

`government.usgis_caltrans_gis_d_top2.get` · `GET /services/CCVRA/CCVRA_Wildfire_Risk/FeatureServer/0/query` · passed 3/3 live tests, ~74 ms

2026 Caltrans Climate Change Vulnerability and Risk Assessment (CCVRA). Asset properties, Riverine Flooding exposure indicators, and risk components and ratings for the State Highway System's (SHS) roads, bridges, tunnels, and culverts, using 10th mile segments.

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
  "action": "government.usgis_caltrans_gis_d_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### California All Public Roads Network (California Department of Transportation …

`government.usgis_caltrans_gis_d_top3.get` · `GET /services/CHhighway/All_Roads/FeatureServer/0/query` · passed 3/3 live tests, ~204 ms

The Caltrans All Roads Linear Referencing Services (LRS) dataset provides the base geometry for federally required Highway Performance Monitoring System (HPMS) business data, functionally classified roads for the California Roads System (CRS) (a requirement for federal funding of local agency projec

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
  "action": "government.usgis_caltrans_gis_d_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://caltrans-gis.dot.ca.gov.

