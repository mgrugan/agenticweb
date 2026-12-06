# Saddle Brook

The official website of Saddle Brook: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.saddlebrooknj.us
- **API:** https://www.saddlebrooknj.us/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Saddle Brook

`government.uscity_saddlebrooknj_news.search` · `GET /posts` · passed 3/3 live tests, ~1814 ms

Latest news, announcements and notices published on the official website of Saddle Brook, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_saddlebrooknj_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Saddle Brook

`government.uscity_saddlebrooknj_pages.search` · `GET /pages` · passed 3/3 live tests, ~1078 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Saddle Brook.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_saddlebrooknj_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Saddle Brook

`government.uscity_saddlebrooknj_search.search` · `GET /search` · passed 3/3 live tests, ~1216 ms

Search all news and pages on the official website of Saddle Brook and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"rification"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_saddlebrooknj_search.search",
  "inputs": {
    "search": "rification",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.saddlebrooknj.us.

