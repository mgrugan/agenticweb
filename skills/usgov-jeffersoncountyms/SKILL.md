# Jefferson County Board of Supervisors

The official website of Jefferson County Board of Supervisors (Fayette, MS): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://jeffersoncountyms.gov
- **API:** https://jeffersoncountyms.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Jefferson County Board of Supervisors

`government.usgov_jeffersoncount_news.search` · `GET /posts` · passed 3/3 live tests, ~2624 ms

Latest news, announcements and notices published on the official website of Jefferson County Board of Supervisors (Fayette, MS), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_jeffersoncount_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Jefferson County Board of Supervisors

`government.usgov_jeffersoncount_pages.search` · `GET /pages` · passed 3/3 live tests, ~3826 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Jefferson County Board of Supervisors (Fayette, MS).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_jeffersoncount_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Jefferson County Board of Superv…

`government.usgov_jeffersoncount_search.search` · `GET /search` · passed 3/3 live tests, ~4967 ms

Search all news and pages on the official website of Jefferson County Board of Supervisors (Fayette, MS) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"fishing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_jeffersoncount_search.search",
  "inputs": {
    "search": "fishing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://jeffersoncountyms.gov.

