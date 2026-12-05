# USGS ScienceBase Catalog

Search US Geological Survey datasets and data releases.

- **Category:** science
- **Website:** https://www.usgs.gov/sciencebase-instructions-and-documentation/api-and-web-services
- **API:** https://www.sciencebase.gov
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get one item by id

`science.us_usgs_sciencebase_datasets.get` · `GET /catalog/item/{itemId}` · passed 3/3 live tests, ~2037 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `itemId` | yes | string | `"4f4e4760e4b07f02db47df9c"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "science.us_usgs_sciencebase_datasets.get",
  "inputs": {
    "itemId": "4f4e4760e4b07f02db47df9c",
    "format": "json"
  }
}
```

### Search ScienceBase items

`science.us_usgs_sciencebase_datasets.search` · `GET /catalog/items` · passed 3/3 live tests, ~177 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"lithium"` |
| `format` | yes | string | `"json"` |
| `max` | yes | integer | `3` |

Example:

```json
{
  "action": "science.us_usgs_sciencebase_datasets.search",
  "inputs": {
    "q": "lithium",
    "format": "json",
    "max": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://www.usgs.gov.
Forms found: 6 (6 search).

