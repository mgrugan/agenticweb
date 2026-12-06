# Tofte Township

The official website of Tofte Township (Tofte, MN): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://toftemn.gov
- **API:** https://toftemn.gov/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Tofte Township

`government.usgov_toftemn_news.search` · `GET /posts` · passed 3/3 live tests, ~499 ms

Latest news, announcements and notices published on the official website of Tofte Township (Tofte, MN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_toftemn_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Tofte Township

`government.usgov_toftemn_pages.search` · `GET /pages` · passed 3/3 live tests, ~517 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Tofte Township (Tofte, MN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_toftemn_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Tofte Township

`government.usgov_toftemn_search.search` · `GET /search` · passed 3/3 live tests, ~916 ms

Search all news and pages on the official website of Tofte Township (Tofte, MN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"minutes"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_toftemn_search.search",
  "inputs": {
    "search": "minutes",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://toftemn.gov.

