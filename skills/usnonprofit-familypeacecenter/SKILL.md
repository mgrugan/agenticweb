# Sojourner Family Peace Center

The official website of Sojourner Family Peace Center: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://familypeacecenter.org
- **API:** https://familypeacecenter.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Sojourner Family Peace Center

`social.usnonprofit_familype_news.search` · `GET /posts` · passed 3/3 live tests, ~2794 ms

Latest news, announcements and notices published on the official website of Sojourner Family Peace Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_familype_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Sojourner Family Peace Center

`social.usnonprofit_familype_pages.search` · `GET /pages` · passed 3/3 live tests, ~3111 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Sojourner Family Peace Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_familype_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Sojourner Family Peace Center

`social.usnonprofit_familype_search.search` · `GET /search` · passed 3/3 live tests, ~2744 ms

Search all news and pages on the official website of Sojourner Family Peace Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"awareness"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_familype_search.search",
  "inputs": {
    "search": "awareness",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://familypeacecenter.org.
Publishes llms.txt.

