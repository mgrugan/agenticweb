# Cactus and Succulent Society of America

The official website of Cactus and Succulent Society of America: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.cactusandsucculentsociety.org
- **API:** https://www.cactusandsucculentsociety.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cactus and Succulent Society of America

`social.usnonprofit_cactusan_news.search` · `GET /posts` · passed 3/3 live tests, ~3917 ms

Latest news, announcements and notices published on the official website of Cactus and Succulent Society of America, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cactusan_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Cactus and Succulent Society of America

`social.usnonprofit_cactusan_pages.search` · `GET /pages` · passed 3/3 live tests, ~2812 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Cactus and Succulent Society of America.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cactusan_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Cactus and Succulent Society of …

`social.usnonprofit_cactusan_search.search` · `GET /search` · passed 3/3 live tests, ~2276 ms

Search all news and pages on the official website of Cactus and Succulent Society of America and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"contest"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_cactusan_search.search",
  "inputs": {
    "search": "contest",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cactusandsucculentsociety.org.

