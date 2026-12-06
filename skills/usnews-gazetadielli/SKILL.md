# Dielli

The official website of Dielli: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.gazetadielli.com
- **API:** https://www.gazetadielli.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Dielli

`media.usnews_gazetadielli_news.search` · `GET /posts` · passed 3/3 live tests, ~464 ms

Latest news, announcements and notices published on the official website of Dielli, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_gazetadielli_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Dielli

`media.usnews_gazetadielli_pages.search` · `GET /pages` · passed 3/3 live tests, ~298 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Dielli.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_gazetadielli_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Dielli

`media.usnews_gazetadielli_search.search` · `GET /search` · passed 3/3 live tests, ~4675 ms

Search all news and pages on the official website of Dielli and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"bashkuara"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_gazetadielli_search.search",
  "inputs": {
    "search": "bashkuara",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.gazetadielli.com.

