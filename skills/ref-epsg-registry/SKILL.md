# EPSG Geodetic Parameter Registry

Search coordinate reference systems by name and get the full definition of one by its EPSG code.

- **Category:** developer
- **Website:** https://apps.epsg.org/api/swagger/ui/index
- **API:** https://apps.epsg.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search coordinate systems

`developer.ref_epsg_registry_epsg.search` · `GET /api/v1/CoordRefSystem/` · passed 3/3 live tests, ~475 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `keywords` | yes | string | `"british"` |
| `pageSize` | no | integer | `3` |

Example:

```json
{
  "action": "developer.ref_epsg_registry_epsg.search",
  "inputs": {
    "keywords": "british",
    "pageSize": 3
  }
}
```

### One coordinate system

`developer.ref_epsg_registry_epsg.get` · `GET /api/v1/CoordRefSystem/{code}/` · passed 3/3 live tests, ~100 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | integer | `27700` |

Example:

```json
{
  "action": "developer.ref_epsg_registry_epsg.get",
  "inputs": {
    "code": 27700
  }
}
```

## Site map

Crawled 1 page(s) on https://apps.epsg.org.

