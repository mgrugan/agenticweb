# Ohio Memory (Ohio history collections)

Search the digital collections of the Ohio History Connection and State Library of Ohio: photographs, letters, newspapers, maps and objects from Ohio's past.

- **Category:** education
- **Website:** https://ohiomemory.org
- **API:** https://ohiomemory.org
- **robots.txt:** 224 rules apply, crawl delay 1s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the digital collections by keyword

`education.us_ohio_memory_archives.search` · `GET /digital/api/search/searchterm/{term}/maxRecords/{maxRecords}` · passed 3/3 live tests, ~1759 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `term` | yes | string | `"school"` |
| `maxRecords` | yes | integer | `5` |

Example:

```json
{
  "action": "education.us_ohio_memory_archives.search",
  "inputs": {
    "term": "school",
    "maxRecords": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://ohiomemory.org.

