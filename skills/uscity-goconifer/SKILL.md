# Conifer

The official website of Conifer: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.goconifer.com
- **API:** https://www.goconifer.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Conifer

`government.uscity_goconifer_news.search` · `GET /posts` · passed 3/3 live tests, ~1761 ms

Latest news, announcements and notices published on the official website of Conifer, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_goconifer_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Conifer

`government.uscity_goconifer_pages.search` · `GET /pages` · passed 3/3 live tests, ~1158 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Conifer.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_goconifer_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Conifer

`government.uscity_goconifer_search.search` · `GET /search` · passed 3/3 live tests, ~1282 ms

Search all news and pages on the official website of Conifer and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"naturally"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_goconifer_search.search",
  "inputs": {
    "search": "naturally",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.goconifer.com.

