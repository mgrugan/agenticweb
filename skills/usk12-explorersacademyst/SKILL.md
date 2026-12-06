# Explorers Academy of Science and Technology

The official website of Explorers Academy of Science and Technology (Toledo, OH): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.explorersacademyst.com
- **API:** https://www.explorersacademyst.com/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Explorers Academy of Science and Technology

`education.usk12_explorersacade_news.search` · `GET /posts` · passed 3/3 live tests, ~2586 ms

Latest news, announcements and notices published on the official website of Explorers Academy of Science and Technology (Toledo, OH), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_explorersacade_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Explorers Academy of Science and Techno…

`education.usk12_explorersacade_pages.search` · `GET /pages` · passed 3/3 live tests, ~2487 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Explorers Academy of Science and Technology (Toledo, OH).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_explorersacade_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Explorers Academy of Science and…

`education.usk12_explorersacade_search.search` · `GET /search` · passed 3/3 live tests, ~3090 ms

Search all news and pages on the official website of Explorers Academy of Science and Technology (Toledo, OH) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_explorersacade_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.explorersacademyst.com.

