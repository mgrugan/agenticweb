# Thomasville Center for the Arts

The official website of Thomasville Center for the Arts: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://thomasvillearts.org
- **API:** https://thomasvillearts.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Thomasville Center for the Arts

`social.usnonprofit_thomasvi_news.search` · `GET /posts` · passed 3/3 live tests, ~1121 ms

Latest news, announcements and notices published on the official website of Thomasville Center for the Arts, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_thomasvi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Thomasville Center for the Arts

`social.usnonprofit_thomasvi_pages.search` · `GET /pages` · passed 3/3 live tests, ~1100 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Thomasville Center for the Arts.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_thomasvi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Thomasville Center for the Arts

`social.usnonprofit_thomasvi_search.search` · `GET /search` · passed 3/3 live tests, ~1072 ms

Search all news and pages on the official website of Thomasville Center for the Arts and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"appreciation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_thomasvi_search.search",
  "inputs": {
    "search": "appreciation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://thomasvillearts.org.

