# 6th Judicial Circuit Office of the Public Defender

The official website of 6th Judicial Circuit Office of the Public Defender (Clearwater, FL): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://flpd6.gov
- **API:** https://flpd6.gov/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from 6th Judicial Circuit Office of the Public …

`government.usgov_flpd6_news.search` · `GET /posts` · passed 3/3 live tests, ~1144 ms

Latest news, announcements and notices published on the official website of 6th Judicial Circuit Office of the Public Defender (Clearwater, FL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_flpd6_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of 6th Judicial Circuit Office of the Publ…

`government.usgov_flpd6_pages.search` · `GET /pages` · passed 3/3 live tests, ~1064 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of 6th Judicial Circuit Office of the Public Defender (Clearwater, FL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_flpd6_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of 6th Judicial Circuit Office of t…

`government.usgov_flpd6_search.search` · `GET /search` · passed 3/3 live tests, ~1755 ms

Search all news and pages on the official website of 6th Judicial Circuit Office of the Public Defender (Clearwater, FL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"recognized"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_flpd6_search.search",
  "inputs": {
    "search": "recognized",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://flpd6.gov.

