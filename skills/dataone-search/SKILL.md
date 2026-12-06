# DataONE

Search environmental and earth science datasets held across the DataONE network of research repositories.

- **Category:** science
- **Website:** https://dataoneorg.github.io/api-documentation/
- **API:** https://cn.dataone.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search environmental science datasets

`science.dataone_search_catalogue.search` · `GET /cn/v2/query/solr/` · passed 3/3 live tests, ~170 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"census"` |
| `fl` | yes | string | `"id,title,datasource,dateUploaded"` |
| `rows` | yes | integer | `3` |
| `wt` | yes | string | `"json"` |

Example:

```json
{
  "action": "science.dataone_search_catalogue.search",
  "inputs": {
    "q": "census",
    "fl": "id,title,datasource,dateUploaded",
    "rows": 3,
    "wt": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://dataoneorg.github.io.
Forms found: 3 (3 search).

