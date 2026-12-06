# Nevada League of Cities and Municipalities

The official website of Nevada League of Cities and Municipalities: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://nvleague.com
- **API:** https://nvleague.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Nevada League of Cities and Municipalities

`social.usnonprofit_nvleague_news.search` · `GET /posts` · passed 3/3 live tests, ~864 ms

Latest news, announcements and notices published on the official website of Nevada League of Cities and Municipalities, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nvleague_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Nevada League of Cities and Municipalities

`social.usnonprofit_nvleague_pages.search` · `GET /pages` · passed 3/3 live tests, ~801 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Nevada League of Cities and Municipalities.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nvleague_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Nevada League of Cities and Muni…

`social.usnonprofit_nvleague_search.search` · `GET /search` · passed 3/3 live tests, ~540 ms

Search all news and pages on the official website of Nevada League of Cities and Municipalities and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"league"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_nvleague_search.search",
  "inputs": {
    "search": "league",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://nvleague.com.

