# I.B.E.W. - Local No. 5 Credit Union

The official website of I.B.E.W. - Local No. 5 Credit Union (Pittsburgh, PA): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://ibew5.virtualcu.net
- **API:** https://ibew5.virtualcu.net/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from I.B.E.W. - Local No. 5 Credit Union

`finance.uscu_ibew5_virtualcu_news.search` · `GET /posts` · passed 3/3 live tests, ~1348 ms

Latest news, announcements and notices published on the official website of I.B.E.W. - Local No. 5 Credit Union (Pittsburgh, PA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_ibew5_virtualcu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of I.B.E.W. - Local No. 5 Credit Union

`finance.uscu_ibew5_virtualcu_pages.search` · `GET /pages` · passed 3/3 live tests, ~982 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of I.B.E.W. - Local No. 5 Credit Union (Pittsburgh, PA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_ibew5_virtualcu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of I.B.E.W. - Local No. 5 Credit Union

`finance.uscu_ibew5_virtualcu_search.search` · `GET /search` · passed 3/3 live tests, ~1216 ms

Search all news and pages on the official website of I.B.E.W. - Local No. 5 Credit Union (Pittsburgh, PA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"newsletter"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_ibew5_virtualcu_search.search",
  "inputs": {
    "search": "newsletter",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ibew5.virtualcu.net.

