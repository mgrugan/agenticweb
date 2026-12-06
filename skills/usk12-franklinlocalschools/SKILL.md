# Franklin Local

The official website of Franklin Local (Duncan Falls, OH): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.franklinlocalschools.org
- **API:** https://www.franklinlocalschools.org/wp-json/wp/v2
- **robots.txt:** 18 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Franklin Local

`education.usk12_franklinlocals_news.search` · `GET /posts` · passed 3/3 live tests, ~516 ms

Latest news, announcements and notices published on the official website of Franklin Local (Duncan Falls, OH), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_franklinlocals_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Franklin Local

`education.usk12_franklinlocals_pages.search` · `GET /pages` · passed 3/3 live tests, ~695 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Franklin Local (Duncan Falls, OH).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_franklinlocals_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Franklin Local

`education.usk12_franklinlocals_search.search` · `GET /search` · passed 3/3 live tests, ~769 ms

Search all news and pages on the official website of Franklin Local (Duncan Falls, OH) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"parentsquare"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_franklinlocals_search.search",
  "inputs": {
    "search": "parentsquare",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.franklinlocalschools.org.

