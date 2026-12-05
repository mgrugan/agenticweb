# Rhode Island Department of Environmental Management

Public records and map data published by Rhode Island Department of Environmental Management in the United States: Shellfish Harvest Restrictions and Monitoring (2026), RIEMA Effective Flood Zones, E911 - RI -Statewide Addresses.

- **Category:** government
- **Website:** https://risegis.ri.gov/hosting/rest/services
- **API:** https://risegis.ri.gov/hosting/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Rhode Island Department of Environmen…

`government.usgis_risegis_ri_services.list` · `GET /services` · passed 3/3 live tests, ~269 ms

List the map data services published by Rhode Island Department of Environmental Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_risegis_ri_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Shellfish Harvest Restrictions and Monitoring (2026) (Rhode Island Department…

`government.usgis_risegis_ri_top1.get` · `GET /services/RIDEM/Shellfish_Harvest_Restrictions_FS/FeatureServer/0/query` · passed 3/3 live tests, ~314 ms

Comprehensive geospatial data depicting shellfish harvest restrictions, marina buffer zones, tag areas, navigation markers, and water quality monitoring sites in Rhode Island coastal waters. At this time this layer has not been share directly with RIGIS to be published as part of the RIGIS data cata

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
  "action": "government.usgis_risegis_ri_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### RIEMA Effective Flood Zones (Rhode Island Department of Environmental Managem…

`government.usgis_risegis_ri_top2.get` · `GET /services/RIEMA/RI_Current_Floodplain_Mapping_4_0/MapServer/0/query` · passed 3/3 live tests, ~688 ms

RIEMA Effective Flood Zones, published by Rhode Island Department of Environmental Management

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
  "action": "government.usgis_risegis_ri_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### E911 - RI -Statewide Addresses (Rhode Island Department of Environmental Mana…

`government.usgis_risegis_ri_top3.get` · `GET /services/E911/e911Sites/MapServer/0/query` · passed 3/3 live tests, ~79 ms

E911 - RI -Statewide Addresses, published by Rhode Island Department of Environmental Management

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
  "action": "government.usgis_risegis_ri_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://risegis.ri.gov.

