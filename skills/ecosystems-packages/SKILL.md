# Ecosyste.ms Packages

One lookup across dozens of software package catalogues: downloads, number of dependent projects, rankings, maintainers and release history for any open-source package.

- **Category:** developer
- **Website:** https://packages.ecosyste.ms/docs
- **API:** https://packages.ecosyste.ms
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Downloads, dependents, rankings and maintainers of a package

`developer.ecosystems_packages_packages.get` · `GET /api/v1/registries/{registry}/packages/{name}` · passed 3/3 live tests, ~68 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `registry` | yes | string | `"npmjs.org"` |
| `name` | yes | string | `"react"` |

Example:

```json
{
  "action": "developer.ecosystems_packages_packages.get",
  "inputs": {
    "registry": "npmjs.org",
    "name": "react"
  }
}
```

## Site map

Crawled 1 page(s) on https://packages.ecosyste.ms.

