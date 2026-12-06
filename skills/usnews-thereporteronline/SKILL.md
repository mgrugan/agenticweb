# The Reporter

The official website of The Reporter: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.thereporteronline.com
- **API:** https://www.thereporteronline.com/wp-json/wp/v2
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Reporter

`media.usnews_thereporteron_news.search` · `GET /posts` · passed 3/3 live tests, ~753 ms

Latest news, announcements and notices published on the official website of The Reporter, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_thereporteron_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Reporter

`media.usnews_thereporteron_pages.search` · `GET /pages` · passed 3/3 live tests, ~715 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Reporter.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_thereporteron_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Reporter

`media.usnews_thereporteron_search.search` · `GET /search` · passed 3/3 live tests, ~492 ms

Search all news and pages on the official website of The Reporter and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"experience"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_thereporteron_search.search",
  "inputs": {
    "search": "experience",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.thereporteronline.com.

