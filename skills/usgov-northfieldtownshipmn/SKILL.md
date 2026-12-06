# Northfield  Township

The official website of Northfield Township (Northfield, MN): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://northfieldtownshipmn.gov
- **API:** https://northfieldtownshipmn.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Northfield Township

`government.usgov_northfieldtown_news.search` · `GET /posts` · passed 3/3 live tests, ~2384 ms

Latest news, announcements and notices published on the official website of Northfield Township (Northfield, MN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_northfieldtown_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Northfield Township

`government.usgov_northfieldtown_pages.search` · `GET /pages` · passed 3/3 live tests, ~2211 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Northfield Township (Northfield, MN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_northfieldtown_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Northfield Township

`government.usgov_northfieldtown_search.search` · `GET /search` · passed 3/3 live tests, ~2383 ms

Search all news and pages on the official website of Northfield Township (Northfield, MN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"supervisor"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_northfieldtown_search.search",
  "inputs": {
    "search": "supervisor",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://northfieldtownshipmn.gov.

