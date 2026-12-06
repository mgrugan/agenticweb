# ONHI

Public records and map data published by ONHI in the United States: Oklahoma Comprehensive Wildlife Conservation Strategy Regions, Game Types of Oklahoma (Duck and Fletcher), Protected Areas Database of Oklahoma (PAD OK).

- **Category:** government
- **Website:** https://obsgis.csa.ou.edu:6443/arcgis/rest/services
- **API:** https://obsgis.csa.ou.edu:6443/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ONHI

`government.usgis_obsgis_csa_ou_services.list` · `GET /services` · passed 3/3 live tests, ~236 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_obsgis_csa_ou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Oklahoma Comprehensive Wildlife Conservation Strategy Regions (ONHI)

`government.usgis_obsgis_csa_ou_top1.get` · `GET /services/ONHI/OKWCSR/FeatureServer/0/query` · passed 3/3 live tests, ~167 ms

Six regions of the Oklahoma Comprehensive Wildlife Conservation Strategy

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
  "action": "government.usgis_obsgis_csa_ou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Game Types of Oklahoma (Duck and Fletcher) (ONHI)

`government.usgis_obsgis_csa_ou_top2.get` · `GET /services/ONHI/Duck_and_Fletcher/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

The Game Types of Oklahoma and A Game Type Map of Oklahoma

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
  "action": "government.usgis_obsgis_csa_ou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Protected Areas Database of Oklahoma (PAD OK) (ONHI)

`government.usgis_obsgis_csa_ou_top3.get` · `GET /services/ONHI/PAD_OK/FeatureServer/0/query` · passed 3/3 live tests, ~393 ms

Protected Areas Database for Oklahoma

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
  "action": "government.usgis_obsgis_csa_ou_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://obsgis.csa.ou.edu:6443.

