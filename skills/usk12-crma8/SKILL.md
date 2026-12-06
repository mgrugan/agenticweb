# Alliance College-Ready Middle Academy 8 District

The official website of Alliance College-Ready Middle Academy 8 District (Los Angeles, CA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.crma8.org
- **API:** https://www.crma8.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Alliance College-Ready Middle Academy 8 Di…

`education.usk12_crma8_news.search` · `GET /posts` · passed 3/3 live tests, ~3288 ms

Latest news, announcements and notices published on the official website of Alliance College-Ready Middle Academy 8 District (Los Angeles, CA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_crma8_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Alliance College-Ready Middle Academy 8…

`education.usk12_crma8_pages.search` · `GET /pages` · passed 3/3 live tests, ~6021 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Alliance College-Ready Middle Academy 8 District (Los Angeles, CA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_crma8_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Alliance College-Ready Middle Ac…

`education.usk12_crma8_search.search` · `GET /search` · passed 3/3 live tests, ~2315 ms

Search all news and pages on the official website of Alliance College-Ready Middle Academy 8 District (Los Angeles, CA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"meeting"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_crma8_search.search",
  "inputs": {
    "search": "meeting",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.crma8.org.

