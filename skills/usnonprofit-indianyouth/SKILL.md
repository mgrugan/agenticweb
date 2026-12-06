# Running Strong for American Indian Youth

The official website of Running Strong for American Indian Youth: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://indianyouth.org
- **API:** https://indianyouth.org/wp-json/wp/v2
- **robots.txt:** 4 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Running Strong for American Indian Youth

`social.usnonprofit_indianyo_news.search` · `GET /posts` · passed 3/3 live tests, ~1392 ms

Latest news, announcements and notices published on the official website of Running Strong for American Indian Youth, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_indianyo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Running Strong for American Indian Youth

`social.usnonprofit_indianyo_pages.search` · `GET /pages` · passed 3/3 live tests, ~1028 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Running Strong for American Indian Youth.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_indianyo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Running Strong for American Indi…

`social.usnonprofit_indianyo_search.search` · `GET /search` · passed 3/3 live tests, ~1080 ms

Search all news and pages on the official website of Running Strong for American Indian Youth and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"generations"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_indianyo_search.search",
  "inputs": {
    "search": "generations",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://indianyouth.org.
Publishes llms.txt.

