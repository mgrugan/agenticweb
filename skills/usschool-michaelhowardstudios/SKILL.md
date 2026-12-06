# Michael Howard Studios

The official website of Michael Howard Studios: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://michaelhowardstudios.com
- **API:** https://michaelhowardstudios.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find pages on the official website of Michael Howard Studios

`education.usschool_michaelhowa_pages.search` · `GET /pages` · passed 3/3 live tests, ~2101 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Michael Howard Studios.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_michaelhowa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Michael Howard Studios

`education.usschool_michaelhowa_search.search` · `GET /search` · passed 3/3 live tests, ~1089 ms

Search all news and pages on the official website of Michael Howard Studios and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_michaelhowa_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://michaelhowardstudios.com.

## Not used

- `/posts`: failed live test: timeout

