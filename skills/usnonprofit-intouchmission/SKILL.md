# In Touch Mission International

The official website of In Touch Mission International: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://intouchmission.org
- **API:** https://intouchmission.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from In Touch Mission International

`social.usnonprofit_intouchm_news.search` · `GET /posts` · passed 3/3 live tests, ~3540 ms

Latest news, announcements and notices published on the official website of In Touch Mission International, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_intouchm_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of In Touch Mission International

`social.usnonprofit_intouchm_pages.search` · `GET /pages` · passed 3/3 live tests, ~1764 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of In Touch Mission International.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_intouchm_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of In Touch Mission International

`social.usnonprofit_intouchm_search.search` · `GET /search` · passed 3/3 live tests, ~1092 ms

Search all news and pages on the official website of In Touch Mission International and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"impossible"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_intouchm_search.search",
  "inputs": {
    "search": "impossible",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://intouchmission.org.

