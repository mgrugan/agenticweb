# Citizens Bank & Trust

The official website of Citizens Bank & Trust (Rock Port, MO): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://cbtmo.com
- **API:** https://cbtmo.com/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Citizens Bank & Trust

`finance.usbank_cbtmo_news.search` · `GET /posts` · passed 3/3 live tests, ~1081 ms

Latest news, announcements and notices published on the official website of Citizens Bank & Trust (Rock Port, MO), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_cbtmo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Citizens Bank & Trust

`finance.usbank_cbtmo_pages.search` · `GET /pages` · passed 3/3 live tests, ~2889 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Citizens Bank & Trust (Rock Port, MO).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_cbtmo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Citizens Bank & Trust

`finance.usbank_cbtmo_search.search` · `GET /search` · passed 3/3 live tests, ~1174 ms

Search all news and pages on the official website of Citizens Bank & Trust (Rock Port, MO) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"estate"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_cbtmo_search.search",
  "inputs": {
    "search": "estate",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cbtmo.com.

