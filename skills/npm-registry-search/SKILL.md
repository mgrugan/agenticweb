# npm Package Search

Search the npm catalogue of JavaScript packages by keyword and see each package's popularity, downloads, maintainers and latest version.

- **Category:** developer
- **Website:** https://github.com/npm/registry/blob/main/docs/REGISTRY-API.md
- **API:** https://registry.npmjs.org
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search packages with download and popularity figures

`developer.npm_registry_search_packages.search` · `GET /-/v1/search` · passed 3/3 live tests, ~183 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `text` | yes | string | `"analytics"` |
| `size` | no | integer |  |

Example:

```json
{
  "action": "developer.npm_registry_search_packages.search",
  "inputs": {
    "text": "analytics"
  }
}
```

### Latest version of a package: description, licence, homepage, dependencies

`developer.npm_registry_search_packages.get` · `GET /{package}/latest` · passed 3/3 live tests, ~21 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `package` | yes | string | `"react"` |

Example:

```json
{
  "action": "developer.npm_registry_search_packages.get",
  "inputs": {
    "package": "react"
  }
}
```

## Site map

Crawled 3 page(s) on https://github.com.
Forms found: 3 (0 search).
OpenSearch: https://github.com/opensearch.xml
Publishes llms.txt.

