# Skolverket (Swedish National Agency for Education)

Official Swedish school data: the register of school units by municipality, a search of schools with their programmes, and the national curriculum with every subject and its syllabus.

- **Category:** government
- **Website:** https://www.skolverket.se/om-oss/oppna-data
- **API:** https://api.skolverket.se
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List Swedish municipalities with their codes

`government.skolverket_sweden_schools.get` · `GET /skolenhetsregistret/v1/kommun` · passed 3/3 live tests, ~295 ms

Example:

```json
{
  "action": "government.skolverket_sweden_schools.get",
  "inputs": {}
}
```

### List all school units in a Swedish municipality

`government.skolverket_sweden_schools2.get` · `GET /skolenhetsregistret/v1/kommun/{kommunkod}` · passed 3/3 live tests, ~1314 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `kommunkod` | yes | string | `"0180"` |

Example:

```json
{
  "action": "government.skolverket_sweden_schools2.get",
  "inputs": {
    "kommunkod": "0180"
  }
}
```

### Get details of one Swedish school unit: address, head teacher, school forms

`government.skolverket_sweden_schools3.get` · `GET /skolenhetsregistret/v1/skolenhet/{skolenhetskod}` · passed 3/3 live tests, ~254 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `skolenhetskod` | yes | string | `"85782695"` |

Example:

```json
{
  "action": "government.skolverket_sweden_schools3.get",
  "inputs": {
    "skolenhetskod": "85782695"
  }
}
```

### Get the national syllabus for a subject: aims, core content, grading criteria

`government.skolverket_sweden_curriculum.get` · `GET /syllabus/v1/subjects/{code}` · passed 3/3 live tests, ~211 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | string | `"GRGRMAT01"` |

Example:

```json
{
  "action": "government.skolverket_sweden_curriculum.get",
  "inputs": {
    "code": "GRGRMAT01"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.skolverket.se.

## Not used

- `/planned-educations/v3/school-units`: failed live test: HTTP 406

