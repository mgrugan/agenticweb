# Library of Congress Collections

Browse the Library of Congress's digital collections, including its free-to-use picture sets and classic children's books, with titles, dates, images and links.

- **Category:** education
- **Website:** https://www.loc.gov/apis/json-and-yaml/
- **API:** https://www.loc.gov
- **robots.txt:** 12 rules apply, crawl delay 5s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the Library's free-to-use and reuse picture sets

`education.us_library_of_congre_images.get` · `GET /free-to-use/` · passed 3/3 live tests, ~61 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `fo` | yes | string | `"json"` |

Example:

```json
{
  "action": "education.us_library_of_congre_images.get",
  "inputs": {
    "fo": "json"
  }
}
```

### List items in a Library of Congress digital collection

`education.us_library_of_congre_collections.search` · `GET /collections/{collection}/` · passed 3/3 live tests, ~4926 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `collection` | yes | string | `"childrens-book-selections"` |
| `fo` | yes | string | `"json"` |
| `c` | yes | integer | `5` |
| `sp` | no | integer |  |
| `q` | no | string |  |

Example:

```json
{
  "action": "education.us_library_of_congre_collections.search",
  "inputs": {
    "collection": "childrens-book-selections",
    "fo": "json",
    "c": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.loc.gov.
Forms found: 3 (3 search).
OpenSearch: https://www.loc.gov/search/opensearch.xml

