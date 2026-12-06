# Council for Agricultural Science and Technology

The official website of Council for Agricultural Science and Technology: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://cast-science.org
- **API:** https://cast-science.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Council for Agricultural Science and Techn…

`social.usnonprofit_cast_sci_news.search` · `GET /posts` · passed 3/3 live tests, ~3514 ms

Latest news, announcements and notices published on the official website of Council for Agricultural Science and Technology, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cast_sci_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Council for Agricultural Science and Te…

`social.usnonprofit_cast_sci_pages.search` · `GET /pages` · passed 3/3 live tests, ~2857 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Council for Agricultural Science and Technology.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cast_sci_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Council for Agricultural Science…

`social.usnonprofit_cast_sci_search.search` · `GET /search` · passed 3/3 live tests, ~2518 ms

Search all news and pages on the official website of Council for Agricultural Science and Technology and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"agricultural"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_cast_sci_search.search",
  "inputs": {
    "search": "agricultural",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cast-science.org.
Publishes llms.txt.

