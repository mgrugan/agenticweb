# Pacific Sun

The official website of Pacific Sun: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://pacificsun.com
- **API:** https://pacificsun.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Pacific Sun

`media.usnews_pacificsun_news.search` · `GET /posts` · passed 3/3 live tests, ~738 ms

Latest news, announcements and notices published on the official website of Pacific Sun, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_pacificsun_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Pacific Sun

`media.usnews_pacificsun_pages.search` · `GET /pages` · passed 3/3 live tests, ~537 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Pacific Sun.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_pacificsun_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Pacific Sun

`media.usnews_pacificsun_search.search` · `GET /search` · passed 3/3 live tests, ~436 ms

Search all news and pages on the official website of Pacific Sun and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"christmas"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_pacificsun_search.search",
  "inputs": {
    "search": "christmas",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://pacificsun.com.
Publishes llms.txt.

