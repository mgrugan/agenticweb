# Ananda Marga Universal Relief Team

The official website of Ananda Marga Universal Relief Team: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.amurt.net
- **API:** https://www.amurt.net/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Ananda Marga Universal Relief Team

`social.usnonprofit_amurt_news.search` · `GET /posts` · passed 3/3 live tests, ~1395 ms

Latest news, announcements and notices published on the official website of Ananda Marga Universal Relief Team, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_amurt_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Ananda Marga Universal Relief Team

`social.usnonprofit_amurt_pages.search` · `GET /pages` · passed 3/3 live tests, ~956 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Ananda Marga Universal Relief Team.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_amurt_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Ananda Marga Universal Relief Team

`social.usnonprofit_amurt_search.search` · `GET /search` · passed 3/3 live tests, ~1081 ms

Search all news and pages on the official website of Ananda Marga Universal Relief Team and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"emergency"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_amurt_search.search",
  "inputs": {
    "search": "emergency",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.amurt.net.

