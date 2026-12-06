# Securcommunity Credit Union

The official website of Securcommunity Credit Union (Cordova, TN): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.securcommunityfcu.org
- **API:** https://www.securcommunityfcu.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Securcommunity Credit Union

`finance.uscu_securcommunityf_news.search` · `GET /posts` · passed 3/3 live tests, ~410 ms

Latest news, announcements and notices published on the official website of Securcommunity Credit Union (Cordova, TN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_securcommunityf_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Securcommunity Credit Union

`finance.uscu_securcommunityf_pages.search` · `GET /pages` · passed 3/3 live tests, ~1826 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Securcommunity Credit Union (Cordova, TN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_securcommunityf_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Securcommunity Credit Union

`finance.uscu_securcommunityf_search.search` · `GET /search` · passed 3/3 live tests, ~1077 ms

Search all news and pages on the official website of Securcommunity Credit Union (Cordova, TN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"statement"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_securcommunityf_search.search",
  "inputs": {
    "search": "statement",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.securcommunityfcu.org.

