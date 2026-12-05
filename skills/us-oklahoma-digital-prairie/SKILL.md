# Oklahoma Digital Prairie

Search the Oklahoma Department of Libraries' digital collections of state documents, photographs, newspapers and maps.

- **Category:** education
- **Website:** https://digitalprairie.ok.gov
- **API:** https://digitalprairie.ok.gov
- **robots.txt:** 30 rules apply, crawl delay 1s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the digital collections by keyword

`education.us_oklahoma_digital_archives.search` · `GET /digital/api/search/searchterm/{term}/maxRecords/{maxRecords}` · passed 3/3 live tests, ~255 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `term` | yes | string | `"dust bowl"` |
| `maxRecords` | yes | integer | `5` |

Example:

```json
{
  "action": "education.us_oklahoma_digital_archives.search",
  "inputs": {
    "term": "dust bowl",
    "maxRecords": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://digitalprairie.ok.gov.

