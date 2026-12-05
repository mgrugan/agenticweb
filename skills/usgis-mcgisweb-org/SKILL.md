# mcgisweb.org

Public records and map data published by mcgisweb.org in the United States: Building Footprints, Incentive Zones.

- **Category:** government
- **Website:** https://www.mcgisweb.org/mcgc/rest/services
- **API:** https://www.mcgisweb.org/mcgc/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by mcgisweb.org

`government.usgis_mcgisweb_services.list` · `GET /services` · passed 3/3 live tests, ~704 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mcgisweb_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Building Footprints (mcgisweb.org)

`government.usgis_mcgisweb_top1.get` · `GET /services/OpenData/OpenData/MapServer/0/query` · passed 3/3 live tests, ~71 ms

Building footprints for McLean County, Illinois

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
  "action": "government.usgis_mcgisweb_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.mcgisweb.org.

## Not used

- `/services/McGIS_Viewer/Layers/MapServer/21/query`: failed live test: site returned an error

