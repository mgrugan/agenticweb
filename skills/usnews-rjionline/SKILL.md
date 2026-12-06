# RJI News

The official website of RJI News: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://rjionline.org
- **API:** https://rjionline.org/wp-json/wp/v2
- **robots.txt:** 4 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from RJI News

`media.usnews_rjionline_news.search` · `GET /posts` · passed 3/3 live tests, ~793 ms

Latest news, announcements and notices published on the official website of RJI News, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_rjionline_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of RJI News

`media.usnews_rjionline_pages.search` · `GET /pages` · passed 3/3 live tests, ~519 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of RJI News.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_rjionline_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of RJI News

`media.usnews_rjionline_search.search` · `GET /search` · passed 3/3 live tests, ~539 ms

Search all news and pages on the official website of RJI News and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"knowledge"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_rjionline_search.search",
  "inputs": {
    "search": "knowledge",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://rjionline.org.

