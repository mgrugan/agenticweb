# Pew Research Center

The official website of Pew Research Center: latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.pewresearch.org
- **API:** https://www.pewresearch.org/wp-json/wp/v2
- **robots.txt:** 14 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Pew Research Center

`finance.usfin_pewresearch_news.search` · `GET /posts` · passed 3/3 live tests, ~442 ms

Latest news, announcements and notices published on the official website of Pew Research Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_pewresearch_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Pew Research Center

`finance.usfin_pewresearch_pages.search` · `GET /pages` · passed 3/3 live tests, ~405 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Pew Research Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_pewresearch_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Pew Research Center

`finance.usfin_pewresearch_search.search` · `GET /search` · passed 3/3 live tests, ~412 ms

Search all news and pages on the official website of Pew Research Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"confidence"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usfin_pewresearch_search.search",
  "inputs": {
    "search": "confidence",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.pewresearch.org.
Publishes llms.txt.

