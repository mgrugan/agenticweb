# The Daily Aztec

The official website of The Daily Aztec: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.thedailyaztec.com
- **API:** https://www.thedailyaztec.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 6s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Daily Aztec

`media.usnews_thedailyaztec_news.search` · `GET /posts` · passed 3/3 live tests, ~1182 ms

Latest news, announcements and notices published on the official website of The Daily Aztec, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_thedailyaztec_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Daily Aztec

`media.usnews_thedailyaztec_pages.search` · `GET /pages` · passed 3/3 live tests, ~634 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Daily Aztec.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_thedailyaztec_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Daily Aztec

`media.usnews_thedailyaztec_search.search` · `GET /search` · passed 3/3 live tests, ~3685 ms

Search all news and pages on the official website of The Daily Aztec and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"courtyard"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_thedailyaztec_search.search",
  "inputs": {
    "search": "courtyard",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.thedailyaztec.com.

