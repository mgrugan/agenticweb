# U.S. Census Burearu

Public records and map data published by U.S. Census Burearu in the United States: Friends of the Chicago River Explore Chicago River System Map WFL1, People webmap WFL1, Chicago-Calumet River Watershed.

- **Category:** government
- **Website:** https://services9.arcgis.com/AmgnhNUQOhIscOKJ/arcgis/rest/services
- **API:** https://services9.arcgis.com/AmgnhNUQOhIscOKJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Census Burearu

`government.usgis_u_s_census_bur_services.list` · `GET /services` · passed 3/3 live tests, ~172 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_census_bur_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Friends of the Chicago River Explore Chicago River System Map WFL1 (U.S. Cens…

`government.usgis_u_s_census_bur_top1.get` · `GET /services/Friends_of_the_Chicago_River_Explore_Chicago_River_System_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~158 ms

Map of the Chicago River System and Friends of the Chicago River's service area for public viewing on the Friends of the Chicago River website.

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
  "action": "government.usgis_u_s_census_bur_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### People webmap WFL1 (U.S. Census Burearu)

`government.usgis_u_s_census_bur_top2.get` · `GET /services/People_webmap_WFL1/FeatureServer/9/query` · passed 3/3 live tests, ~77 ms

Website map showing geospatial features about and for people in the Chicago-Calumet River Watersheds.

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
  "action": "government.usgis_u_s_census_bur_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Chicago-Calumet River Watershed (U.S. Census Burearu)

`government.usgis_u_s_census_bur_top3.get` · `GET /services/ChicagoRiverWatershed_Trimmed/FeatureServer/1/query` · passed 3/3 live tests, ~83 ms

Created to represent the Chicago-Calumet River watershed (in Illinois). Data derived from WBD dataset. The intent of defining Hydrologic Units (HU) within the Watershed Boundary Dataset is to establish a base-line drainage boundary framework, accounting for all land and surface areas. Hydrologic un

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
  "action": "government.usgis_u_s_census_bur_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Census Burearu

`government.usgis_u_s_census_bur_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Friends_of_the_Chicago_River_Explore_Chicago_River_System_Map_WFL1"` |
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
  "action": "government.usgis_u_s_census_bur_rows.get",
  "inputs": {
    "service": "Friends_of_the_Chicago_River_Explore_Chicago_River_System_Map_WFL1",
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

