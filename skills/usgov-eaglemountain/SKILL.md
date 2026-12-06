# Eagle Mountain City

The official website of Eagle Mountain City (Eagle Mountain, UT): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.eaglemountain.gov
- **API:** https://www.eaglemountain.gov/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Eagle Mountain City

`government.usgov_eaglemountain_news.search` · `GET /posts` · passed 3/3 live tests, ~3305 ms

Latest news, announcements and notices published on the official website of Eagle Mountain City (Eagle Mountain, UT), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_eaglemountain_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Eagle Mountain City

`government.usgov_eaglemountain_pages.search` · `GET /pages` · passed 3/3 live tests, ~803 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Eagle Mountain City (Eagle Mountain, UT).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_eaglemountain_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Eagle Mountain City

`government.usgov_eaglemountain_search.search` · `GET /search` · passed 3/3 live tests, ~896 ms

Search all news and pages on the official website of Eagle Mountain City (Eagle Mountain, UT) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"birthday"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_eaglemountain_search.search",
  "inputs": {
    "search": "birthday",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.eaglemountain.gov.

