# Polish Legal Acts (Sejm ELI)

Polish Journal of Laws: search acts by title, read an act's status and dates, and see which acts it amends or is based on.

- **Category:** government
- **Website:** https://api.sejm.gov.pl/eli_pl.html
- **API:** https://api.sejm.gov.pl
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Polish legal acts by title

`government.poland_sejm_eli_law.get` · `GET /eli/acts/search` · passed 3/3 live tests, ~1071 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `title` | yes | string | `"VAT"` |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "government.poland_sejm_eli_law.get",
  "inputs": {
    "title": "VAT",
    "limit": 3
  }
}
```

### Get one act from the Journal of Laws

`government.poland_sejm_eli_law2.get` · `GET /eli/acts/DU/{year}/{position}` · passed 3/3 live tests, ~959 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `year` | yes | integer | `2024` |
| `position` | yes | integer | `361` |

Example:

```json
{
  "action": "government.poland_sejm_eli_law2.get",
  "inputs": {
    "year": 2024,
    "position": 361
  }
}
```

### Acts that an act refers to or changes

`government.poland_sejm_eli_law3.get` · `GET /eli/acts/DU/{year}/{position}/references` · passed 3/3 live tests, ~696 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `year` | yes | integer | `2024` |
| `position` | yes | integer | `361` |

Example:

```json
{
  "action": "government.poland_sejm_eli_law3.get",
  "inputs": {
    "year": 2024,
    "position": 361
  }
}
```

## Site map

Crawled 1 page(s) on https://api.sejm.gov.pl.

