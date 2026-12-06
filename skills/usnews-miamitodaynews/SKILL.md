# Miami Today

The official website of Miami Today: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://miamitodaynews.com
- **API:** https://miamitodaynews.com/wp-json/wp/v2
- **robots.txt:** 16 rules apply, crawl delay 15s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Miami Today

`media.usnews_miamitodaynew_news.search` · `GET /posts` · passed 3/3 live tests, ~777 ms

Latest news, announcements and notices published on the official website of Miami Today, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_miamitodaynew_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Miami Today

`media.usnews_miamitodaynew_pages.search` · `GET /pages` · passed 3/3 live tests, ~881 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Miami Today.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_miamitodaynew_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Miami Today

`media.usnews_miamitodaynew_search.search` · `GET /search` · passed 3/3 live tests, ~1215 ms

Search all news and pages on the official website of Miami Today and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"crossroads"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_miamitodaynew_search.search",
  "inputs": {
    "search": "crossroads",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://miamitodaynews.com.

