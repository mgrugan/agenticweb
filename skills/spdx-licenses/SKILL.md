# SPDX License List

The standard list of licence identifiers (including Creative Commons and open-data licences) used to label datasets and code, with the full text of each licence.

- **Category:** developer
- **Website:** https://spdx.org/licenses/
- **API:** https://spdx.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List all SPDX licence identifiers

`developer.spdx_licenses_licenses.get` · `GET /licenses/licenses.json` · passed 3/3 live tests, ~177 ms

Example:

```json
{
  "action": "developer.spdx_licenses_licenses.get",
  "inputs": {}
}
```

### Get one licence by SPDX identifier

`developer.spdx_licenses_licenses2.get` · `GET /licenses/{id}.json` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"CC-BY-4.0"` |

Example:

```json
{
  "action": "developer.spdx_licenses_licenses2.get",
  "inputs": {
    "id": "CC-BY-4.0"
  }
}
```

## Site map

Crawled 3 page(s) on https://spdx.org.

