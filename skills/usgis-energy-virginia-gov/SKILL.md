# VA DMME

Public records and map data published by VA DMME in the United States: Utilities - Geothermal Virginia (DMME), Utilities - AML Virginia (DMME), Utilities - Mineral Resources of Virginia Commodities (DMME).

- **Category:** government
- **Website:** https://energy.virginia.gov/gis/rest/services
- **API:** https://energy.virginia.gov/gis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by VA DMME

`government.usgis_energy_virgini_services.list` · `GET /services` · passed 3/3 live tests, ~87 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_energy_virgini_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Utilities - Geothermal Virginia (DMME) (VA DMME)

`government.usgis_energy_virgini_top1.get` · `GET /services/DGMR/Geothermal/FeatureServer/1/query` · passed 3/3 live tests, ~127 ms

Geothermal features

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
  "action": "government.usgis_energy_virgini_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Utilities - Mineral Resources of Virginia Commodities (DMME) (VA DMME)

`government.usgis_energy_virgini_top3.get` · `GET /services/DGMR/MineralResourcesOfVirginia/MapServer/1/query` · passed 3/3 live tests, ~487 ms

Utilities - Mineral Resources of Virginia Commodities (DMME), published by VA DMME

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
  "action": "government.usgis_energy_virgini_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://energy.virginia.gov.

## Not used

- `/services/AML/AML_fs/FeatureServer/0/query`: failed live test: timeout

