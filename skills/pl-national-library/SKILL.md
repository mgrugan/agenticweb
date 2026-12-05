# National Library of Poland Catalogue

Search the Polish national bibliography by title or author and get full bibliographic records.

- **Category:** education
- **Website:** https://data.bn.org.pl
- **API:** https://data.bn.org.pl
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search bibliographic records

`education.pl_national_library_library.get` · `GET /api/institutions/bibs.json` · passed 3/3 live tests, ~161 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `title` | yes | string | `"pan tadeusz"` |
| `limit` | no | integer | `5` |
| `author` | no | string |  |

Example:

```json
{
  "action": "education.pl_national_library_library.get",
  "inputs": {
    "title": "pan tadeusz",
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://data.bn.org.pl.
Forms found: 2 (0 search).

