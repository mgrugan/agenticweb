# Arizona Center for Investigative Reporting

The official website of Arizona Center for Investigative Reporting: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://azcir.org
- **API:** https://azcir.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Arizona Center for Investigative Reporting

`social.usnonprofit_azcir_news.search` · `GET /posts` · passed 3/3 live tests, ~1051 ms

Latest news, announcements and notices published on the official website of Arizona Center for Investigative Reporting, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_azcir_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Arizona Center for Investigative Reporting

`social.usnonprofit_azcir_pages.search` · `GET /pages` · passed 3/3 live tests, ~1107 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Arizona Center for Investigative Reporting.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_azcir_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Arizona Center for Investigative…

`social.usnonprofit_azcir_search.search` · `GET /search` · passed 3/3 live tests, ~1191 ms

Search all news and pages on the official website of Arizona Center for Investigative Reporting and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"groundwater"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_azcir_search.search",
  "inputs": {
    "search": "groundwater",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://azcir.org.

