# Grand Valley Lanthorn

The official website of Grand Valley Lanthorn: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.lanthorn.com
- **API:** https://www.lanthorn.com/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 6s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Grand Valley Lanthorn

`media.usnews_lanthorn_news.search` · `GET /posts` · passed 3/3 live tests, ~206 ms

Latest news, announcements and notices published on the official website of Grand Valley Lanthorn, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_lanthorn_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Grand Valley Lanthorn

`media.usnews_lanthorn_pages.search` · `GET /pages` · passed 3/3 live tests, ~238 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Grand Valley Lanthorn.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_lanthorn_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Grand Valley Lanthorn

`media.usnews_lanthorn_search.search` · `GET /search` · passed 3/3 live tests, ~330 ms

Search all news and pages on the official website of Grand Valley Lanthorn and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"collaborative"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_lanthorn_search.search",
  "inputs": {
    "search": "collaborative",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.lanthorn.com.

