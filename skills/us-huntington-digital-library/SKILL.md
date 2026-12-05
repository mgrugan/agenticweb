# Huntington Digital Library

Search digitised manuscripts, rare books, maps and photographs from the Huntington Library in California, strong on early American and British history.

- **Category:** education
- **Website:** https://hdl.huntington.org
- **API:** https://hdl.huntington.org
- **robots.txt:** 42 rules apply, crawl delay 1s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the digital collections by keyword

`education.us_huntington_digita_archives.search` · `GET /digital/api/search/searchterm/{term}/maxRecords/{maxRecords}` · passed 3/3 live tests, ~285 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `term` | yes | string | `"map"` |
| `maxRecords` | yes | integer | `5` |

Example:

```json
{
  "action": "education.us_huntington_digita_archives.search",
  "inputs": {
    "term": "map",
    "maxRecords": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://hdl.huntington.org.

