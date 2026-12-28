# Scratch

Look up Scratch projects, studios and users, and search shared projects by topic, for primary and lower-secondary coding lessons.

- **Category:** education
- **Website:** https://en.scratch-wiki.info/wiki/Scratch_API
- **API:** https://api.scratch.mit.edu
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get a project's title, instructions, author and statistics

`education.scratch_projects_coding.get` · `GET /projects/{projectId}` · passed 3/3 live tests, ~117 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `projectId` | yes | integer | `10128407` |

Example:

```json
{
  "action": "education.scratch_projects_coding.get",
  "inputs": {
    "projectId": 10128407
  }
}
```

### Get a Scratch user's profile

`education.scratch_projects_coding2.get` · `GET /users/{username}` · passed 3/3 live tests, ~53 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `username` | yes | string | `"griffpatch"` |

Example:

```json
{
  "action": "education.scratch_projects_coding2.get",
  "inputs": {
    "username": "griffpatch"
  }
}
```

### Get a studio (a shared collection of projects)

`education.scratch_projects_coding3.get` · `GET /studios/{studioId}` · passed 3/3 live tests, ~391 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `studioId` | yes | integer | `146521` |

Example:

```json
{
  "action": "education.scratch_projects_coding3.get",
  "inputs": {
    "studioId": 146521
  }
}
```

### Search shared Scratch projects

`education.scratch_projects_coding.search` · `GET /search/projects` · passed 3/3 live tests, ~112 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"fractions"` |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "education.scratch_projects_coding.search",
  "inputs": {
    "q": "fractions",
    "limit": 3
  }
}
```

### List the projects a user has shared

`education.scratch_projects_coding4.get` · `GET /users/{username}/projects` · passed 3/3 live tests, ~55 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `username` | yes | string | `"griffpatch"` |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "education.scratch_projects_coding4.get",
  "inputs": {
    "username": "griffpatch",
    "limit": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://en.scratch-wiki.info.
Forms found: 8 (3 search).
OpenSearch: https://en.scratch-wiki.info/w/rest.php/v1/search

