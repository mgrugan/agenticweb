# maps.edc.uri.edu

Public records and map data published by maps.edc.uri.edu in the United States: Contour Lines: 2 Foot, 1-ft Contours (2022), Contour Lines: 5 Foot.

- **Category:** government
- **Website:** https://maps.edc.uri.edu/rigis/rest/services
- **API:** https://maps.edc.uri.edu/rigis/rest
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.edc.uri.edu

`government.usgis_maps_edc_uri_services.list` · `GET /services` · passed 3/3 live tests, ~69 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_edc_uri_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Contour Lines: 2 Foot (maps.edc.uri.edu)

`government.usgis_maps_edc_uri_top1.get` · `GET /services/TOPO/Contours_02ft_2011_spf/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

Statewide elevation contour lines (2-ft intervals) derived from a digital elevation model originally produced as part of the 2011 Northeast Lidar Project.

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
  "action": "government.usgis_maps_edc_uri_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 1-ft Contours (2022) (maps.edc.uri.edu)

`government.usgis_maps_edc_uri_top2.get` · `GET /services/TOPO/TOPO_Contours_01ft_2022_spf/FeatureServer/1/query` · passed 3/3 live tests, ~96 ms

Detailed 1-foot interval contours for Rhode Island derived from 2022 lidar data, supporting terrain and planning analyses.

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
  "action": "government.usgis_maps_edc_uri_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Contour Lines: 5 Foot (maps.edc.uri.edu)

`government.usgis_maps_edc_uri_top3.get` · `GET /services/TOPO/Contours_05ft_2011_spf/FeatureServer/0/query` · passed 3/3 live tests, ~103 ms

Statewide elevation contour lines (5-ft intervals) derived from a digital elevation model originally produced as part of the 2011 Northeast Lidar Project.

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
  "action": "government.usgis_maps_edc_uri_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.edc.uri.edu.

