# Administrative Office of the Courts of Georgia

The official website of Administrative Office of the Courts of Georgia (Atlanta, GA): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://georgiacourts.gov
- **API:** https://georgiacourts.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Administrative Office of the Courts of Geo…

`government.usgov_georgiacourts_news.search` · `GET /posts` · passed 3/3 live tests, ~1112 ms

Latest news, announcements and notices published on the official website of Administrative Office of the Courts of Georgia (Atlanta, GA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_georgiacourts_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Administrative Office of the Courts of …

`government.usgov_georgiacourts_pages.search` · `GET /pages` · passed 3/3 live tests, ~1580 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Administrative Office of the Courts of Georgia (Atlanta, GA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_georgiacourts_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Administrative Office of the Cou…

`government.usgov_georgiacourts_search.search` · `GET /search` · passed 3/3 live tests, ~1083 ms

Search all news and pages on the official website of Administrative Office of the Courts of Georgia (Atlanta, GA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"ginsberg"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_georgiacourts_search.search",
  "inputs": {
    "search": "ginsberg",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://georgiacourts.gov.

