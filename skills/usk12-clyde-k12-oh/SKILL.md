# Clyde-Green Springs Exempted Village

The official website of Clyde-Green Springs Exempted Village (Clyde, OH): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://clyde.k12.oh.us
- **API:** https://clyde.k12.oh.us/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Clyde-Green Springs Exempted Village

`education.usk12_clyde_k12_oh_news.search` · `GET /posts` · passed 3/3 live tests, ~3765 ms

Latest news, announcements and notices published on the official website of Clyde-Green Springs Exempted Village (Clyde, OH), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_clyde_k12_oh_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Clyde-Green Springs Exempted Village

`education.usk12_clyde_k12_oh_pages.search` · `GET /pages` · passed 3/3 live tests, ~1805 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Clyde-Green Springs Exempted Village (Clyde, OH).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_clyde_k12_oh_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Clyde-Green Springs Exempted Vil…

`education.usk12_clyde_k12_oh_search.search` · `GET /search` · passed 3/3 live tests, ~2266 ms

Search all news and pages on the official website of Clyde-Green Springs Exempted Village (Clyde, OH) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_clyde_k12_oh_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://clyde.k12.oh.us.

