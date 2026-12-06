# UA Local Union 189

The official website of UA Local Union 189: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://ualocal189.com
- **API:** https://ualocal189.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from UA Local Union 189

`social.usnonprofit_ualocal1_news.search` · `GET /posts` · passed 3/3 live tests, ~3219 ms

Latest news, announcements and notices published on the official website of UA Local Union 189, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ualocal1_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of UA Local Union 189

`social.usnonprofit_ualocal1_pages.search` · `GET /pages` · passed 3/3 live tests, ~2684 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of UA Local Union 189.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ualocal1_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of UA Local Union 189

`social.usnonprofit_ualocal1_search.search` · `GET /search` · passed 3/3 live tests, ~2236 ms

Search all news and pages on the official website of UA Local Union 189 and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"retiree"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ualocal1_search.search",
  "inputs": {
    "search": "retiree",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ualocal189.com.

