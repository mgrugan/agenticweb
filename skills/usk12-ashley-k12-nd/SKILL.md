# Ashley 9

The official website of Ashley 9 (Ashley, ND): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.ashley.k12.nd.us
- **API:** https://www.ashley.k12.nd.us/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Ashley 9

`education.usk12_ashley_k12_nd_news.search` · `GET /posts` · passed 3/3 live tests, ~3513 ms

Latest news, announcements and notices published on the official website of Ashley 9 (Ashley, ND), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_ashley_k12_nd_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Ashley 9

`education.usk12_ashley_k12_nd_pages.search` · `GET /pages` · passed 3/3 live tests, ~1824 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Ashley 9 (Ashley, ND).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_ashley_k12_nd_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Ashley 9

`education.usk12_ashley_k12_nd_search.search` · `GET /search` · passed 3/3 live tests, ~2503 ms

Search all news and pages on the official website of Ashley 9 (Ashley, ND) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_ashley_k12_nd_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ashley.k12.nd.us.

