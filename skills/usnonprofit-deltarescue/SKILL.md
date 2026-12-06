# D.E.L.T.A. Rescue (Dedication and Everlasting Love to Animals)

The official website of D.E.L.T.A. Rescue (Dedication and Everlasting Love to Animals): latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://deltarescue.org
- **API:** https://deltarescue.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from D.E.L.T.A. Rescue (Dedication and Everlast…

`social.usnonprofit_deltares_news.search` · `GET /posts` · passed 3/3 live tests, ~1325 ms

Latest news, announcements and notices published on the official website of D.E.L.T.A. Rescue (Dedication and Everlasting Love to Animals), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_deltares_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of D.E.L.T.A. Rescue (Dedication and Everl…

`social.usnonprofit_deltares_pages.search` · `GET /pages` · passed 3/3 live tests, ~1124 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of D.E.L.T.A. Rescue (Dedication and Everlasting Love to Animals).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_deltares_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of D.E.L.T.A. Rescue (Dedication an…

`social.usnonprofit_deltares_search.search` · `GET /search` · passed 3/3 live tests, ~967 ms

Search all news and pages on the official website of D.E.L.T.A. Rescue (Dedication and Everlasting Love to Animals) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"giuliani"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_deltares_search.search",
  "inputs": {
    "search": "giuliani",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://deltarescue.org.

