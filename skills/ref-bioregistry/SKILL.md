# Bioregistry

Look up a life-science identifier prefix to get its name, ID pattern, example and where it resolves.

- **Category:** science
- **Website:** https://bioregistry.io/apidocs/
- **API:** https://bioregistry.io
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Registry entry for a prefix

`science.ref_bioregistry_identifiers.get` · `GET /api/registry/{prefix}` · passed 3/3 live tests, ~155 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `prefix` | yes | string | `"doid"` |

Example:

```json
{
  "action": "science.ref_bioregistry_identifiers.get",
  "inputs": {
    "prefix": "doid"
  }
}
```

## Site map

Crawled 1 page(s) on https://bioregistry.io.

