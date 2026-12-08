# ClearlyDefined

Curated licence and source information for open-source components: the declared licence, licences found in files, and a completeness score. Used for licence compliance checks.

- **Category:** developer
- **Website:** https://api.clearlydefined.io/api-docs/
- **API:** https://api.clearlydefined.io
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get the licence definition for an npm package version

`developer.clearlydefined_licen_licenses.get` · `GET /definitions/npm/npmjs/-/{name}/{version}` · passed 3/3 live tests, ~129 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"express"` |
| `version` | yes | string | `"4.18.2"` |

Example:

```json
{
  "action": "developer.clearlydefined_licen_licenses.get",
  "inputs": {
    "name": "express",
    "version": "4.18.2"
  }
}
```

### Get the licence definition for a Python package version

`developer.clearlydefined_licen_licenses2.get` · `GET /definitions/pypi/pypi/-/{name}/{version}` · passed 3/3 live tests, ~108 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"requests"` |
| `version` | yes | string | `"2.31.0"` |

Example:

```json
{
  "action": "developer.clearlydefined_licen_licenses2.get",
  "inputs": {
    "name": "requests",
    "version": "2.31.0"
  }
}
```

## Site map

Crawled 1 page(s) on https://api.clearlydefined.io.

