# Crested Butte News

The official website of Crested Butte News: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.crestedbuttenews.com
- **API:** https://www.crestedbuttenews.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Crested Butte News

`media.usnews_crestedbutten_news.search` · `GET /posts` · passed 3/3 live tests, ~691 ms

Latest news, announcements and notices published on the official website of Crested Butte News, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_crestedbutten_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Crested Butte News

`media.usnews_crestedbutten_pages.search` · `GET /pages` · passed 3/3 live tests, ~115 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Crested Butte News.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_crestedbutten_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Crested Butte News

`media.usnews_crestedbutten_search.search` · `GET /search` · passed 3/3 live tests, ~698 ms

Search all news and pages on the official website of Crested Butte News and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"heroes"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_crestedbutten_search.search",
  "inputs": {
    "search": "heroes",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.crestedbuttenews.com.

