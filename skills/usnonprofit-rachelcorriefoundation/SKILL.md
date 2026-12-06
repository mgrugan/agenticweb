# Rachel Corrie Foundation for Peace and Justice

The official website of Rachel Corrie Foundation for Peace and Justice: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://rachelcorriefoundation.org
- **API:** https://rachelcorriefoundation.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Rachel Corrie Foundation for Peace and Jus…

`social.usnonprofit_rachelco_news.search` · `GET /posts` · passed 3/3 live tests, ~3152 ms

Latest news, announcements and notices published on the official website of Rachel Corrie Foundation for Peace and Justice, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_rachelco_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Rachel Corrie Foundation for Peace and …

`social.usnonprofit_rachelco_pages.search` · `GET /pages` · passed 3/3 live tests, ~2884 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Rachel Corrie Foundation for Peace and Justice.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_rachelco_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Rachel Corrie Foundation for Pea…

`social.usnonprofit_rachelco_search.search` · `GET /search` · passed 3/3 live tests, ~2632 ms

Search all news and pages on the official website of Rachel Corrie Foundation for Peace and Justice and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"guardian"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_rachelco_search.search",
  "inputs": {
    "search": "guardian",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://rachelcorriefoundation.org.
Publishes llms.txt.

