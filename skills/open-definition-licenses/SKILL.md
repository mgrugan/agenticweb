# Open Definition Licenses

The Open Knowledge list of data and content licences, saying which ones count as open and whether they require attribution or share-alike.

- **Category:** data
- **Website:** https://licenses.opendefinition.org/
- **API:** https://licenses.opendefinition.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the licences in a group

`data.open_definition_lice_licenses.get` · `GET /licenses/groups/{group}.json` · passed 3/3 live tests, ~41 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `group` | yes | string | `"od"` |

Example:

```json
{
  "action": "data.open_definition_lice_licenses.get",
  "inputs": {
    "group": "od"
  }
}
```

## Site map

Crawled 1 page(s) on https://licenses.opendefinition.org.

