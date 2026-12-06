# Community Charter School of Cambridge (District)

The official website of Community Charter School of Cambridge (District) (Cambridge, MA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.ccscambridge.org
- **API:** https://www.ccscambridge.org/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Community Charter School of Cambridge (Dis…

`education.usk12_ccscambridge_news.search` · `GET /posts` · passed 3/3 live tests, ~2372 ms

Latest news, announcements and notices published on the official website of Community Charter School of Cambridge (District) (Cambridge, MA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_ccscambridge_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Community Charter School of Cambridge (…

`education.usk12_ccscambridge_pages.search` · `GET /pages` · passed 3/3 live tests, ~1133 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Community Charter School of Cambridge (District) (Cambridge, MA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_ccscambridge_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Community Charter School of Camb…

`education.usk12_ccscambridge_search.search` · `GET /search` · passed 3/3 live tests, ~1134 ms

Search all news and pages on the official website of Community Charter School of Cambridge (District) (Cambridge, MA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"november"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_ccscambridge_search.search",
  "inputs": {
    "search": "november",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ccscambridge.org.

