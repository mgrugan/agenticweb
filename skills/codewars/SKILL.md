# Codewars

Look up coding practice challenges with their difficulty rank and languages, and check a student's progress and completed challenges.

- **Category:** developer
- **Website:** https://dev.codewars.com/
- **API:** https://www.codewars.com
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get a coding challenge: description, rank, languages, tags

`developer.codewars_coding.get` · `GET /api/v1/code-challenges/{challenge}` · passed 3/3 live tests, ~129 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `challenge` | yes | string | `"valid-braces"` |

Example:

```json
{
  "action": "developer.codewars_coding.get",
  "inputs": {
    "challenge": "valid-braces"
  }
}
```

### Get a user's rank, honour and languages

`developer.codewars_coding2.get` · `GET /api/v1/users/{username}` · passed 3/3 live tests, ~160 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `username` | yes | string | `"g964"` |

Example:

```json
{
  "action": "developer.codewars_coding2.get",
  "inputs": {
    "username": "g964"
  }
}
```

### List the challenges a user has completed

`developer.codewars_coding3.get` · `GET /api/v1/users/{username}/code-challenges/completed` · passed 3/3 live tests, ~224 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `username` | yes | string | `"g964"` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "developer.codewars_coding3.get",
  "inputs": {
    "username": "g964"
  }
}
```

## Site map

Crawled 1 page(s) on https://dev.codewars.com.

