# Illinois Digital Archives

Search historical photographs, documents and newspapers from the Illinois State Library and libraries across Illinois.

- **Category:** education
- **Website:** https://www.idaillinois.org
- **API:** https://www.idaillinois.org
- **robots.txt:** 280 rules apply, crawl delay 1s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the digital collections by keyword

`education.us_illinois_digital_archives.search` · `GET /digital/api/search/searchterm/{term}/maxRecords/{maxRecords}` · passed 3/3 live tests, ~1402 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `term` | yes | string | `"lincoln"` |
| `maxRecords` | yes | integer | `5` |

Example:

```json
{
  "action": "education.us_illinois_digital_archives.search",
  "inputs": {
    "term": "lincoln",
    "maxRecords": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://www.idaillinois.org.

