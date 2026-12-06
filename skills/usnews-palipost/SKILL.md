# Palisadian-Post

The official website of Palisadian-Post: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://palipost.com
- **API:** https://palipost.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Palisadian-Post

`media.usnews_palipost_news.search` · `GET /posts` · passed 3/3 live tests, ~551 ms

Latest news, announcements and notices published on the official website of Palisadian-Post, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_palipost_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Palisadian-Post

`media.usnews_palipost_pages.search` · `GET /pages` · passed 3/3 live tests, ~451 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Palisadian-Post.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_palipost_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Palisadian-Post

`media.usnews_palipost_search.search` · `GET /search` · passed 3/3 live tests, ~1462 ms

Search all news and pages on the official website of Palisadian-Post and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"entertainer"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_palipost_search.search",
  "inputs": {
    "search": "entertainer",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://palipost.com.
Publishes llms.txt.

