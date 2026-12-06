# Fortress of Solitude

The official website of Fortress of Solitude: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.fortressofsolitude.co.za
- **API:** https://www.fortressofsolitude.co.za/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Fortress of Solitude

`media.usnews_fortressofsol_news.search` · `GET /posts` · passed 3/3 live tests, ~352 ms

Latest news, announcements and notices published on the official website of Fortress of Solitude, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_fortressofsol_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Fortress of Solitude

`media.usnews_fortressofsol_pages.search` · `GET /pages` · passed 3/3 live tests, ~1527 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Fortress of Solitude.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_fortressofsol_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Fortress of Solitude

`media.usnews_fortressofsol_search.search` · `GET /search` · passed 3/3 live tests, ~396 ms

Search all news and pages on the official website of Fortress of Solitude and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"universal"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_fortressofsol_search.search",
  "inputs": {
    "search": "universal",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.fortressofsolitude.co.za.
Publishes llms.txt.

