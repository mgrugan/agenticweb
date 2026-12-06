# Howard Center

The official website of Howard Center: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://howardcenter.org
- **API:** https://howardcenter.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Howard Center

`social.usnonprofit_howardce_news.search` · `GET /posts` · passed 3/3 live tests, ~736 ms

Latest news, announcements and notices published on the official website of Howard Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_howardce_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Howard Center

`social.usnonprofit_howardce_pages.search` · `GET /pages` · passed 3/3 live tests, ~1092 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Howard Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_howardce_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Howard Center

`social.usnonprofit_howardce_search.search` · `GET /search` · passed 3/3 live tests, ~808 ms

Search all news and pages on the official website of Howard Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"welcomes"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_howardce_search.search",
  "inputs": {
    "search": "welcomes",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://howardcenter.org.

