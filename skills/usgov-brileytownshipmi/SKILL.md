# Briley Township

The official website of Briley Township (Atlanta, MI): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.brileytownshipmi.gov
- **API:** https://www.brileytownshipmi.gov/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Briley Township

`government.usgov_brileytownship_news.search` · `GET /posts` · passed 3/3 live tests, ~2224 ms

Latest news, announcements and notices published on the official website of Briley Township (Atlanta, MI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_brileytownship_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Briley Township

`government.usgov_brileytownship_pages.search` · `GET /pages` · passed 3/3 live tests, ~2452 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Briley Township (Atlanta, MI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_brileytownship_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Briley Township

`government.usgov_brileytownship_search.search` · `GET /search` · passed 3/3 live tests, ~1800 ms

Search all news and pages on the official website of Briley Township (Atlanta, MI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"speical"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_brileytownship_search.search",
  "inputs": {
    "search": "speical",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.brileytownshipmi.gov.

