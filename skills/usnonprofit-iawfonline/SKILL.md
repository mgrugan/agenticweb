# International Association of Wildland Fire

The official website of International Association of Wildland Fire: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.iawfonline.org
- **API:** https://www.iawfonline.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from International Association of Wildland Fire

`social.usnonprofit_iawfonli_news.search` · `GET /posts` · passed 3/3 live tests, ~871 ms

Latest news, announcements and notices published on the official website of International Association of Wildland Fire, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_iawfonli_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of International Association of Wildland Fire

`social.usnonprofit_iawfonli_pages.search` · `GET /pages` · passed 3/3 live tests, ~1162 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of International Association of Wildland Fire.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_iawfonli_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of International Association of Wil…

`social.usnonprofit_iawfonli_search.search` · `GET /search` · passed 3/3 live tests, ~1076 ms

Search all news and pages on the official website of International Association of Wildland Fire and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"evaluating"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_iawfonli_search.search",
  "inputs": {
    "search": "evaluating",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.iawfonline.org.

