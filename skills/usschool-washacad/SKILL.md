# Washington State Academy of Sciences

The official website of Washington State Academy of Sciences: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.washacad.org
- **API:** https://www.washacad.org/wp-json/wp/v2
- **robots.txt:** 13 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Washington State Academy of Sciences

`education.usschool_washacad_news.search` · `GET /posts` · passed 3/3 live tests, ~1335 ms

Latest news, announcements and notices published on the official website of Washington State Academy of Sciences, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_washacad_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Washington State Academy of Sciences

`education.usschool_washacad_pages.search` · `GET /pages` · passed 3/3 live tests, ~1812 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Washington State Academy of Sciences.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_washacad_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Washington State Academy of Scie…

`education.usschool_washacad_search.search` · `GET /search` · passed 3/3 live tests, ~1244 ms

Search all news and pages on the official website of Washington State Academy of Sciences and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"rethinking"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_washacad_search.search",
  "inputs": {
    "search": "rethinking",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.washacad.org.

