# Going Concern

The official website of Going Concern: latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.goingconcern.com
- **API:** https://www.goingconcern.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Going Concern

`finance.usfin_goingconcern_news.search` · `GET /posts` · passed 3/3 live tests, ~650 ms

Latest news, announcements and notices published on the official website of Going Concern, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_goingconcern_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Going Concern

`finance.usfin_goingconcern_pages.search` · `GET /pages` · passed 3/3 live tests, ~864 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Going Concern.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_goingconcern_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Going Concern

`finance.usfin_goingconcern_search.search` · `GET /search` · passed 3/3 live tests, ~1020 ms

Search all news and pages on the official website of Going Concern and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"problems"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usfin_goingconcern_search.search",
  "inputs": {
    "search": "problems",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.goingconcern.com.

