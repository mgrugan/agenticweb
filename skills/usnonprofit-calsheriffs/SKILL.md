# California State Sheriffs' Association

The official website of California State Sheriffs' Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.calsheriffs.org
- **API:** https://www.calsheriffs.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from California State Sheriffs' Association

`social.usnonprofit_calsheri_news.search` · `GET /posts` · passed 3/3 live tests, ~694 ms

Latest news, announcements and notices published on the official website of California State Sheriffs' Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_calsheri_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of California State Sheriffs' Association

`social.usnonprofit_calsheri_pages.search` · `GET /pages` · passed 3/3 live tests, ~952 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of California State Sheriffs' Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_calsheri_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of California State Sheriffs' Assoc…

`social.usnonprofit_calsheri_search.search` · `GET /search` · passed 3/3 live tests, ~1161 ms

Search all news and pages on the official website of California State Sheriffs' Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"recipients"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_calsheri_search.search",
  "inputs": {
    "search": "recipients",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.calsheriffs.org.

