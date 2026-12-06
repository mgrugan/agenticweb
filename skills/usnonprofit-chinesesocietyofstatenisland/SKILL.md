# Chinese Society of Staten Island

The official website of Chinese Society of Staten Island: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.chinesesocietyofstatenisland.com
- **API:** https://www.chinesesocietyofstatenisland.com/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Chinese Society of Staten Island

`social.usnonprofit_chineses_news.search` · `GET /posts` · passed 3/3 live tests, ~2219 ms

Latest news, announcements and notices published on the official website of Chinese Society of Staten Island, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_chineses_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Chinese Society of Staten Island

`social.usnonprofit_chineses_pages.search` · `GET /pages` · passed 3/3 live tests, ~1621 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Chinese Society of Staten Island.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_chineses_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Chinese Society of Staten Island

`social.usnonprofit_chineses_search.search` · `GET /search` · passed 3/3 live tests, ~1112 ms

Search all news and pages on the official website of Chinese Society of Staten Island and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"opportunity"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_chineses_search.search",
  "inputs": {
    "search": "opportunity",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.chinesesocietyofstatenisland.com.

