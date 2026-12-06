# Greenfield News

The official website of Greenfield News: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://greenfieldnews.com
- **API:** https://greenfieldnews.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Greenfield News

`media.usnews_greenfieldnew_news.search` · `GET /posts` · passed 3/3 live tests, ~843 ms

Latest news, announcements and notices published on the official website of Greenfield News, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_greenfieldnew_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Greenfield News

`media.usnews_greenfieldnew_pages.search` · `GET /pages` · passed 3/3 live tests, ~256 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Greenfield News.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_greenfieldnew_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Greenfield News

`media.usnews_greenfieldnew_search.search` · `GET /search` · passed 3/3 live tests, ~311 ms

Search all news and pages on the official website of Greenfield News and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"greenfield"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_greenfieldnew_search.search",
  "inputs": {
    "search": "greenfield",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://greenfieldnews.com.

