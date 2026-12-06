# YWCA of San Diego County

The official website of YWCA of San Diego County: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://ywcasandiego.org
- **API:** https://ywcasandiego.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from YWCA of San Diego County

`social.usnonprofit_ywcasand_news.search` · `GET /posts` · passed 3/3 live tests, ~1081 ms

Latest news, announcements and notices published on the official website of YWCA of San Diego County, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ywcasand_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of YWCA of San Diego County

`social.usnonprofit_ywcasand_pages.search` · `GET /pages` · passed 3/3 live tests, ~948 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of YWCA of San Diego County.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ywcasand_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of YWCA of San Diego County

`social.usnonprofit_ywcasand_search.search` · `GET /search` · passed 3/3 live tests, ~1122 ms

Search all news and pages on the official website of YWCA of San Diego County and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"classic"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ywcasand_search.search",
  "inputs": {
    "search": "classic",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ywcasandiego.org.
Publishes llms.txt.

