# maps.roads.maryland.gov

Public records and map data published by maps.roads.maryland.gov in the United States: MDOT SHA NPDES Structures, MDOT SHA NPDES Stormwater Management Facilities (SWMFAC), MDOT SHA Outdoor Advertising Sign Permits.

- **Category:** government
- **Website:** https://maps.roads.maryland.gov/arcgis/rest/services
- **API:** https://maps.roads.maryland.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.roads.maryland.gov

`government.usgis_maps_roads_mar_services.list` · `GET /services` · passed 3/3 live tests, ~68 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_roads_mar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MDOT SHA NPDES Structures (maps.roads.maryland.gov)

`government.usgis_maps_roads_mar_top1.get` · `GET /services/NPDES/NPDES_Simple_Structures_Maryland_MDOTSHA/FeatureServer/0/query` · passed 3/3 live tests, ~7343 ms

A simplified NPDES Structures dataset, representing physical stormwater structures within SHA ROW. Stormwater structures include headwalls, endwalls, cross culverts, pumping stations, stormwater risers & weirs, inlets, pipe connections, and manholes.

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
  "action": "government.usgis_maps_roads_mar_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MDOT SHA NPDES Stormwater Management Facilities (SWMFAC) (maps.roads.maryland…

`government.usgis_maps_roads_mar_top2.get` · `GET /services/NPDES/NPDES_Simple_SWMFAC_Maryland_MDOTSHA/FeatureServer/0/query` · passed 3/3 live tests, ~61 ms

A simplified NPDES Stormwater Management Facilities (SWMFAC) dataset, which represents physical stormwater facilities that accept drainage from SHA facilities. They include, but are not limited to, ponds, wetlands, infiltration practices, filtration practices, and ESD BMPs.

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
  "action": "government.usgis_maps_roads_mar_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MDOT SHA Outdoor Advertising Sign Permits (maps.roads.maryland.gov)

`government.usgis_maps_roads_mar_top3.get` · `GET /services/SalesForce/OutdoorAdvertisingSignPermits_Maryland_MDOTSHA/MapServer/0/query` · passed 3/3 live tests, ~68 ms

MDOT SHA Outdoor Advertising Sign Permits data consists of point geometric features which represent the geographic locations of outdoor advertising signs that have been permitted by MDOT SHA along roadways throughout the State of Maryland. This data is owned & maintained by the MDOT SHA Office of R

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
  "action": "government.usgis_maps_roads_mar_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.roads.maryland.gov.

