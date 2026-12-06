# Los Angeles Business Journal

The official website of Los Angeles Business Journal: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://labusinessjournal.com
- **API:** https://labusinessjournal.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Los Angeles Business Journal

`media.usnews_labusinessjou_news.search` · `GET /posts` · passed 3/3 live tests, ~344 ms

Latest news, announcements and notices published on the official website of Los Angeles Business Journal, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_labusinessjou_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Los Angeles Business Journal

`media.usnews_labusinessjou_pages.search` · `GET /pages` · passed 3/3 live tests, ~313 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Los Angeles Business Journal.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_labusinessjou_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Los Angeles Business Journal

`media.usnews_labusinessjou_search.search` · `GET /search` · passed 3/3 live tests, ~1912 ms

Search all news and pages on the official website of Los Angeles Business Journal and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"commercial"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_labusinessjou_search.search",
  "inputs": {
    "search": "commercial",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://labusinessjournal.com.

