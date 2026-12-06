# SpatialReference.org

Get the PROJJSON definition of a coordinate reference system by its EPSG code.

- **Category:** developer
- **Website:** https://spatialreference.org/
- **API:** https://spatialreference.org
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### PROJJSON for an EPSG code

`developer.ref_spatialreference_epsg.get` · `GET /ref/epsg/{code}/projjson.json` · passed 3/3 live tests, ~218 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | integer | `27700` |

Example:

```json
{
  "action": "developer.ref_spatialreference_epsg.get",
  "inputs": {
    "code": 27700
  }
}
```

## Site map

Crawled 3 page(s) on https://spatialreference.org.
Forms found: 4 (3 search).

