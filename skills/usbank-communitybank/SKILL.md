# Community Bank of Mississippi

The official website of Community Bank of Mississippi (Flowood, MS): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://communitybank.net
- **API:** https://communitybank.net/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 60s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Community Bank of Mississippi

`finance.usbank_communitybank_news.search` · `GET /posts` · passed 3/3 live tests, ~2179 ms

Latest news, announcements and notices published on the official website of Community Bank of Mississippi (Flowood, MS), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_communitybank_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Community Bank of Mississippi

`finance.usbank_communitybank_pages.search` · `GET /pages` · passed 3/3 live tests, ~3834 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Community Bank of Mississippi (Flowood, MS).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_communitybank_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Community Bank of Mississippi

`finance.usbank_communitybank_search.search` · `GET /search` · passed 3/3 live tests, ~3678 ms

Search all news and pages on the official website of Community Bank of Mississippi (Flowood, MS) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"mississippi"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_communitybank_search.search",
  "inputs": {
    "search": "mississippi",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://communitybank.net.

