# Figshare

Search research datasets, figures and papers shared on Figshare and read the full record of any item, including its DOI and files.

- **Category:** science
- **Website:** https://docs.figshare.com/
- **API:** https://api.figshare.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get one public item with its files

`science.figshare_catalogue.get` · `GET /v2/articles/{id}` · passed 3/3 live tests, ~201 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `6025748` |

Example:

```json
{
  "action": "science.figshare_catalogue.get",
  "inputs": {
    "id": 6025748
  }
}
```

### Search public Figshare items

`science.figshare_catalogue.list` · `GET /v2/articles` · passed 3/3 live tests, ~145 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search_for` | yes | string | `"census"` |
| `item_type` | no | integer |  |
| `page_size` | yes | integer | `3` |

Example:

```json
{
  "action": "science.figshare_catalogue.list",
  "inputs": {
    "search_for": "census",
    "page_size": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.figshare.com.

