# Christian Family Life Incorporated

The official website of Christian Family Life Incorporated: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.christianfamilylife.com
- **API:** https://www.christianfamilylife.com/wp-json/wp/v2
- **robots.txt:** 10 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Christian Family Life Incorporated

`social.usnonprofit_christia_news.search` · `GET /posts` · passed 3/3 live tests, ~1103 ms

Latest news, announcements and notices published on the official website of Christian Family Life Incorporated, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_christia_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Christian Family Life Incorporated

`social.usnonprofit_christia_pages.search` · `GET /pages` · passed 3/3 live tests, ~1890 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Christian Family Life Incorporated.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_christia_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Christian Family Life Incorporated

`social.usnonprofit_christia_search.search` · `GET /search` · passed 3/3 live tests, ~2107 ms

Search all news and pages on the official website of Christian Family Life Incorporated and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"happiness"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_christia_search.search",
  "inputs": {
    "search": "happiness",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.christianfamilylife.com.
Publishes llms.txt.

