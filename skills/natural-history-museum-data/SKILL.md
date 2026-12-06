# Natural History Museum Data Portal (London)

Search the Natural History Museum's specimen collection and research data sets: fossils, insects, plants and minerals with where and when they were collected.

- **Category:** science
- **Website:** https://data.nhm.ac.uk/about/download
- **API:** https://data.nhm.ac.uk
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the museum's data sets

`science.natural_history_muse_museum.search` · `GET /api/3/action/package_search` · passed 3/3 live tests, ~924 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"fossil"` |
| `rows` | yes | integer | `3` |

Example:

```json
{
  "action": "science.natural_history_muse_museum.search",
  "inputs": {
    "q": "fossil",
    "rows": 3
  }
}
```

### Search museum specimens

`science.natural_history_muse_museum2.search` · `GET /api/3/action/datastore_search` · passed 3/3 live tests, ~1975 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `resource_id` | yes | string | `"05ff2255-c38a-40c9-b657-4ccb55ab2feb"` |
| `q` | yes | string | `"archaeopteryx"` |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "science.natural_history_muse_museum2.search",
  "inputs": {
    "resource_id": "05ff2255-c38a-40c9-b657-4ccb55ab2feb",
    "q": "archaeopteryx",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://data.nhm.ac.uk.

