# New England Center for Circus Arts

The official website of New England Center for Circus Arts: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.necenterforcircusarts.org
- **API:** https://www.necenterforcircusarts.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from New England Center for Circus Arts

`education.usschool_necenterfor_news.search` · `GET /posts` · passed 3/3 live tests, ~1118 ms

Latest news, announcements and notices published on the official website of New England Center for Circus Arts, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_necenterfor_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of New England Center for Circus Arts

`education.usschool_necenterfor_pages.search` · `GET /pages` · passed 3/3 live tests, ~1068 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of New England Center for Circus Arts.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_necenterfor_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.necenterforcircusarts.org.

## Not used

- `/search`: failed live test: empty list

