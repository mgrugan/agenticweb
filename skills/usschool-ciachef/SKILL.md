# The Culinary Institute of America at Hyde Park

The official website of The Culinary Institute of America at Hyde Park: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.ciachef.edu
- **API:** https://www.ciachef.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Culinary Institute of America at Hyde …

`education.usschool_ciachef_news.search` · `GET /posts` · passed 3/3 live tests, ~1036 ms

Latest news, announcements and notices published on the official website of The Culinary Institute of America at Hyde Park, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_ciachef_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Culinary Institute of America at Hy…

`education.usschool_ciachef_pages.search` · `GET /pages` · passed 3/3 live tests, ~1105 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Culinary Institute of America at Hyde Park.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_ciachef_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Culinary Institute of Americ…

`education.usschool_ciachef_search.search` · `GET /search` · passed 3/3 live tests, ~1103 ms

Search all news and pages on the official website of The Culinary Institute of America at Hyde Park and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"cookbooks"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_ciachef_search.search",
  "inputs": {
    "search": "cookbooks",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ciachef.edu.

