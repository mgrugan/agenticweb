# Pacific Citizen

The official website of Pacific Citizen: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.pacificcitizen.org
- **API:** https://www.pacificcitizen.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Pacific Citizen

`media.usnews_pacificcitize_news.search` · `GET /posts` · passed 3/3 live tests, ~656 ms

Latest news, announcements and notices published on the official website of Pacific Citizen, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_pacificcitize_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Pacific Citizen

`media.usnews_pacificcitize_pages.search` · `GET /pages` · passed 3/3 live tests, ~489 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Pacific Citizen.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_pacificcitize_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Pacific Citizen

`media.usnews_pacificcitize_search.search` · `GET /search` · passed 3/3 live tests, ~2181 ms

Search all news and pages on the official website of Pacific Citizen and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"proprietor"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_pacificcitize_search.search",
  "inputs": {
    "search": "proprietor",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.pacificcitizen.org.

