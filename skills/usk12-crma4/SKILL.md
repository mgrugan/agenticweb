# Alliance College-Ready Middle Academy 4 District

The official website of Alliance College-Ready Middle Academy 4 District (Los Angeles, CA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.crma4.org
- **API:** https://www.crma4.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Alliance College-Ready Middle Academy 4 Di…

`education.usk12_crma4_news.search` · `GET /posts` · passed 3/3 live tests, ~4615 ms

Latest news, announcements and notices published on the official website of Alliance College-Ready Middle Academy 4 District (Los Angeles, CA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_crma4_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Alliance College-Ready Middle Academy 4…

`education.usk12_crma4_pages.search` · `GET /pages` · passed 3/3 live tests, ~4706 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Alliance College-Ready Middle Academy 4 District (Los Angeles, CA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_crma4_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Alliance College-Ready Middle Ac…

`education.usk12_crma4_search.search` · `GET /search` · passed 3/3 live tests, ~2309 ms

Search all news and pages on the official website of Alliance College-Ready Middle Academy 4 District (Los Angeles, CA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"schedule"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_crma4_search.search",
  "inputs": {
    "search": "schedule",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.crma4.org.

