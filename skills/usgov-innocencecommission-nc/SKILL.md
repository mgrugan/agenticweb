# The North Carolina Innocence Inquiry Commission

The official website of The North Carolina Innocence Inquiry Commission (Raleigh, NC): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.innocencecommission-nc.gov
- **API:** https://www.innocencecommission-nc.gov/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The North Carolina Innocence Inquiry Commi…

`government.usgov_innocencecommi_news.search` · `GET /posts` · passed 3/3 live tests, ~960 ms

Latest news, announcements and notices published on the official website of The North Carolina Innocence Inquiry Commission (Raleigh, NC), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_innocencecommi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The North Carolina Innocence Inquiry Co…

`government.usgov_innocencecommi_pages.search` · `GET /pages` · passed 3/3 live tests, ~1022 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The North Carolina Innocence Inquiry Commission (Raleigh, NC).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_innocencecommi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The North Carolina Innocence Inq…

`government.usgov_innocencecommi_search.search` · `GET /search` · passed 3/3 live tests, ~4542 ms

Search all news and pages on the official website of The North Carolina Innocence Inquiry Commission (Raleigh, NC) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"exonerated"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_innocencecommi_search.search",
  "inputs": {
    "search": "exonerated",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.innocencecommission-nc.gov.

