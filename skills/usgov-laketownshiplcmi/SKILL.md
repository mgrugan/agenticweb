# Lake Township

The official website of Lake Township (Baldwin, MI): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.laketownshiplcmi.gov
- **API:** https://www.laketownshiplcmi.gov/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Lake Township

`government.usgov_laketownshiplc_news.search` · `GET /posts` · passed 3/3 live tests, ~4392 ms

Latest news, announcements and notices published on the official website of Lake Township (Baldwin, MI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_laketownshiplc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Lake Township

`government.usgov_laketownshiplc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1640 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Lake Township (Baldwin, MI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_laketownshiplc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Lake Township

`government.usgov_laketownshiplc_search.search` · `GET /search` · passed 3/3 live tests, ~954 ms

Search all news and pages on the official website of Lake Township (Baldwin, MI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"accepted"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_laketownshiplc_search.search",
  "inputs": {
    "search": "accepted",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.laketownshiplcmi.gov.

