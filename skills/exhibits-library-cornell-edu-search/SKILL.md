# Online Exhibitions

Online Exhibitions Search

- **Category:** search
- **Website:** https://exhibits.library.cornell.edu
- **API:** https://exhibits.library.cornell.edu
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Online Exhibitions

`search.exhibits_library_cor_search.search` · `GET /catalog/opensearch.json` · passed 3/3 live tests, ~334 ms

Online Exhibitions Search

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"music"` |

Example:

```json
{
  "action": "search.exhibits_library_cor_search.search",
  "inputs": {
    "q": "music"
  }
}
```

## Site map

Crawled 3 page(s) on https://exhibits.library.cornell.edu.
Forms found: 6 (1 search).
OpenSearch: https://exhibits.library.cornell.edu/catalog/opensearch.xml, https://exhibits.library.cornell.edu/keeping-common-birds-common/catalog/opensearch.xml, https://exhibits.library.cornell.edu/drafting-the-library/catalog/opensearch.xml

