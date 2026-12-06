# Syracuse University News

The official website of Syracuse University News: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://news.syr.edu
- **API:** https://news.syr.edu/wp-json/wp/v2
- **robots.txt:** 49 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Syracuse University News

`media.usnews_news_syr_news.search` · `GET /posts` · passed 3/3 live tests, ~1130 ms

Latest news, announcements and notices published on the official website of Syracuse University News, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_news_syr_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Syracuse University News

`media.usnews_news_syr_pages.search` · `GET /pages` · passed 3/3 live tests, ~661 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Syracuse University News.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_news_syr_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Syracuse University News

`media.usnews_news_syr_search.search` · `GET /search` · passed 3/3 live tests, ~788 ms

Search all news and pages on the official website of Syracuse University News and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"collaboration"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_news_syr_search.search",
  "inputs": {
    "search": "collaboration",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://news.syr.edu.
Publishes llms.txt.

