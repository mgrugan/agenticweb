# Digital Commonwealth (Massachusetts collections)

Search photographs, maps, manuscripts, newspapers and other historical items from over 200 Massachusetts libraries, museums and archives, hosted by Boston Public Library.

- **Category:** education
- **Website:** https://www.digitalcommonwealth.org
- **API:** https://www.digitalcommonwealth.org
- **robots.txt:** 21 rules apply, crawl delay 5s
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Massachusetts historical collections

`education.us_digital_commonwea_archives.search` · `GET /search.json` · passed 3/3 live tests, ~292 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"school"` |
| `per_page` | no | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "education.us_digital_commonwea_archives.search",
  "inputs": {
    "q": "school",
    "per_page": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.digitalcommonwealth.org.
Forms found: 5 (4 search).
OpenSearch: https://www.digitalcommonwealth.org/search/opensearch.xml

