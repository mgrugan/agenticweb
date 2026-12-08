# Georgia Archives Virtual Vault

Search historic Georgia photographs, maps, land records and government documents held by the Georgia state archives.

- **Category:** education
- **Website:** https://vault.georgiaarchives.org
- **API:** https://vault.georgiaarchives.org
- **robots.txt:** 65 rules apply, crawl delay 1s
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the digital collections by keyword

`education.us_georgia_archives_archives.search` · `GET /digital/api/search/searchterm/{term}/maxRecords/{maxRecords}` · passed 3/3 live tests, ~776 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `term` | yes | string | `"school"` |
| `maxRecords` | yes | integer | `5` |

Example:

```json
{
  "action": "education.us_georgia_archives_archives.search",
  "inputs": {
    "term": "school",
    "maxRecords": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://vault.georgiaarchives.org.

