# Action Against Hunger USA

The official website of Action Against Hunger USA: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.actionagainsthunger.org
- **API:** https://www.actionagainsthunger.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10800s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Action Against Hunger USA

`social.usnonprofit_actionag_news.search` · `GET /posts` · passed 3/3 live tests, ~2066 ms

Latest news, announcements and notices published on the official website of Action Against Hunger USA, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_actionag_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Action Against Hunger USA

`social.usnonprofit_actionag_pages.search` · `GET /pages` · passed 3/3 live tests, ~2273 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Action Against Hunger USA.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_actionag_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Action Against Hunger USA

`social.usnonprofit_actionag_search.search` · `GET /search` · passed 3/3 live tests, ~803 ms

Search all news and pages on the official website of Action Against Hunger USA and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"table"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_actionag_search.search",
  "inputs": {
    "search": "table",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.actionagainsthunger.org.

