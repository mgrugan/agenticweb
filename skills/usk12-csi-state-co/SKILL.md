# State Charter School Institute

The official website of State Charter School Institute (Denver, CO): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.csi.state.co.us
- **API:** https://www.csi.state.co.us/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from State Charter School Institute

`education.usk12_csi_state_news.search` · `GET /posts` · passed 3/3 live tests, ~3092 ms

Latest news, announcements and notices published on the official website of State Charter School Institute (Denver, CO), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_csi_state_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of State Charter School Institute

`education.usk12_csi_state_pages.search` · `GET /pages` · passed 3/3 live tests, ~1756 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of State Charter School Institute (Denver, CO).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_csi_state_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of State Charter School Institute

`education.usk12_csi_state_search.search` · `GET /search` · passed 3/3 live tests, ~4845 ms

Search all news and pages on the official website of State Charter School Institute (Denver, CO) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"expanding"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_csi_state_search.search",
  "inputs": {
    "search": "expanding",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.csi.state.co.us.

