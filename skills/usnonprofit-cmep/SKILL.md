# Churches for Middle East Peace

The official website of Churches for Middle East Peace: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.cmep.org
- **API:** https://www.cmep.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Churches for Middle East Peace

`social.usnonprofit_cmep_news.search` · `GET /posts` · passed 3/3 live tests, ~1256 ms

Latest news, announcements and notices published on the official website of Churches for Middle East Peace, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cmep_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Churches for Middle East Peace

`social.usnonprofit_cmep_pages.search` · `GET /pages` · passed 3/3 live tests, ~1043 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Churches for Middle East Peace.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cmep_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Churches for Middle East Peace

`social.usnonprofit_cmep_search.search` · `GET /search` · passed 3/3 live tests, ~879 ms

Search all news and pages on the official website of Churches for Middle East Peace and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"lebanon"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_cmep_search.search",
  "inputs": {
    "search": "lebanon",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cmep.org.

