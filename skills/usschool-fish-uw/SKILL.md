# University of Washington School of Aquatic and Fishery Sciences

The official website of University of Washington School of Aquatic and Fishery Sciences: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://fish.uw.edu
- **API:** https://fish.uw.edu/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from University of Washington School of Aquatic…

`education.usschool_fish_uw_news.search` · `GET /posts` · passed 3/3 live tests, ~1203 ms

Latest news, announcements and notices published on the official website of University of Washington School of Aquatic and Fishery Sciences, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_fish_uw_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of University of Washington School of Aqua…

`education.usschool_fish_uw_pages.search` · `GET /pages` · passed 3/3 live tests, ~1111 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of University of Washington School of Aquatic and Fishery Sciences.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_fish_uw_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of University of Washington School …

`education.usschool_fish_uw_search.search` · `GET /search` · passed 3/3 live tests, ~1901 ms

Search all news and pages on the official website of University of Washington School of Aquatic and Fishery Sciences and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hydroelectric"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_fish_uw_search.search",
  "inputs": {
    "search": "hydroelectric",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://fish.uw.edu.

