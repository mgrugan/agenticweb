# Identifiers.org Registry

Look up a scientific identifier prefix (such as taxonomy or doi) to get its ID pattern and description.

- **Category:** science
- **Website:** https://docs.identifiers.org/
- **API:** https://registry.api.identifiers.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Namespace details for a prefix

`science.ref_identifiers_identifiers.get` · `GET /restApi/namespaces/search/findByPrefix` · passed 3/3 live tests, ~197 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `prefix` | yes | string | `"taxonomy"` |

Example:

```json
{
  "action": "science.ref_identifiers_identifiers.get",
  "inputs": {
    "prefix": "taxonomy"
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.identifiers.org.

