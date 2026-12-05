# Oregon Department of Fish and Wildlife

Public records and map data published by Oregon Department of Fish and Wildlife in the United States: Oregon Fish Habitat Distribution, Fish Passage Barriers, ODFW Fish Biologist Districts.

- **Category:** government
- **Website:** https://nrimp.dfw.state.or.us/arcgis/rest/services
- **API:** https://nrimp.dfw.state.or.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Oregon Department of Fish and Wildlife

`government.usgis_nrimp_dfw_stat_services.list` · `GET /services` · passed 3/3 live tests, ~245 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nrimp_dfw_stat_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Oregon Fish Habitat Distribution (Oregon Department of Fish and Wildlife)

`government.usgis_nrimp_dfw_stat_top1.get` · `GET /services/FHD/OregonFishHabitatDistribution2/FeatureServer/1/query` · passed 3/3 live tests, ~231 ms

To provide an inventory of fish habitat distribution for documentation, mapping and analysis.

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
  "action": "government.usgis_nrimp_dfw_stat_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fish Passage Barriers (Oregon Department of Fish and Wildlife)

`government.usgis_nrimp_dfw_stat_top2.get` · `GET /services/FPB/OregonFishPassageBarriers/FeatureServer/0/query` · passed 3/3 live tests, ~212 ms

Oregon Fish Passage Barriers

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
  "action": "government.usgis_nrimp_dfw_stat_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ODFW Fish Biologist Districts (Oregon Department of Fish and Wildlife)

`government.usgis_nrimp_dfw_stat_top3.get` · `GET /services/ODFW_Admin/FishBioDistricts/FeatureServer/0/query` · passed 3/3 live tests, ~239 ms

The purpose of this dataset is to delineate ODFW fish biologist district boundaries. There is one district fish biologist and 1 to several assistant fish biologists in each district. With staffing changes it is common for there to be acting district staff pending more permanent staffing.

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
  "action": "government.usgis_nrimp_dfw_stat_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://nrimp.dfw.state.or.us.

