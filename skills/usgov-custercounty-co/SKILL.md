# Custer County Colorado

The official website of Custer County Colorado (Westcliffe, CO): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://custercounty-co.gov
- **API:** https://custercounty-co.gov/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Custer County Colorado

`government.usgov_custercounty_news.search` · `GET /posts` · passed 3/3 live tests, ~1592 ms

Latest news, announcements and notices published on the official website of Custer County Colorado (Westcliffe, CO), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_custercounty_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Custer County Colorado

`government.usgov_custercounty_pages.search` · `GET /pages` · passed 3/3 live tests, ~549 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Custer County Colorado (Westcliffe, CO).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_custercounty_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Custer County Colorado

`government.usgov_custercounty_search.search` · `GET /search` · passed 3/3 live tests, ~800 ms

Search all news and pages on the official website of Custer County Colorado (Westcliffe, CO) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"public"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_custercounty_search.search",
  "inputs": {
    "search": "public",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://custercounty-co.gov.

