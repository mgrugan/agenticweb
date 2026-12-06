# Illinois State Treasurer's Office

The official website of Illinois State Treasurer's Office (Springfield, IL): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.illinoistreasurer.gov
- **API:** https://www.illinoistreasurer.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Illinois State Treasurer's Office

`government.usgov_illinoistreasu_news.search` · `GET /posts` · passed 3/3 live tests, ~1337 ms

Latest news, announcements and notices published on the official website of Illinois State Treasurer's Office (Springfield, IL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_illinoistreasu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Illinois State Treasurer's Office

`government.usgov_illinoistreasu_pages.search` · `GET /pages` · passed 3/3 live tests, ~1724 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Illinois State Treasurer's Office (Springfield, IL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_illinoistreasu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Illinois State Treasurer's Office

`government.usgov_illinoistreasu_search.search` · `GET /search` · passed 3/3 live tests, ~4512 ms

Search all news and pages on the official website of Illinois State Treasurer's Office (Springfield, IL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"grows"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_illinoistreasu_search.search",
  "inputs": {
    "search": "grows",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.illinoistreasurer.gov.
Publishes llms.txt.

