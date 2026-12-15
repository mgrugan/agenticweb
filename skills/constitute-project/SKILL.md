# Constitute (constitutions of the world)

Read and compare national constitutions, including the US Constitution: find a country's constitution, get its full text, and browse the topics constitutions cover.

- **Category:** government
- **Website:** https://www.constituteproject.org
- **API:** https://www.constituteproject.org
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get the full text of a constitution

`government.constitute_project_constitutions.get` · `GET /service/html` · passed 3/3 live tests, ~1901 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `cons_id` | yes | string | `"United_States_of_America_1992"` |

Example:

```json
{
  "action": "government.constitute_project_constitutions.get",
  "inputs": {
    "cons_id": "United_States_of_America_1992"
  }
}
```

### List the topics used to compare constitutions

`government.constitute_project_constitutions.list` · `GET /service/topics` · passed 3/3 live tests, ~60 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lang` | yes | string | `"en"` |

Example:

```json
{
  "action": "government.constitute_project_constitutions.list",
  "inputs": {
    "lang": "en"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.constituteproject.org.
Forms found: 1 (0 search).

## Not used

- `/service/constitutions`: failed live test: empty list

