# Ecosyste.ms Repositories

Facts about any public code repository or organisation: stars, forks, language, licence, topics, activity and number of repositories.

- **Category:** developer
- **Website:** https://repos.ecosyste.ms/docs
- **API:** https://repos.ecosyste.ms
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### A GitHub organisation: website, location, number of repositories and total stars

`developer.ecosystems_repos_orgs.get` · `GET /api/v1/hosts/GitHub/owners/{owner}` · passed 3/3 live tests, ~107 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `owner` | yes | string | `"django"` |

Example:

```json
{
  "action": "developer.ecosystems_repos_orgs.get",
  "inputs": {
    "owner": "django"
  }
}
```

### Stars, forks, language, topics and activity of a GitHub repository

`developer.ecosystems_repos_repos.get` · `GET /api/v1/hosts/GitHub/repositories/{owner}/{repo}` · passed 3/3 live tests, ~106 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `owner` | yes | string | `"django"` |
| `repo` | yes | string | `"django"` |

Example:

```json
{
  "action": "developer.ecosystems_repos_repos.get",
  "inputs": {
    "owner": "django",
    "repo": "django"
  }
}
```

## Site map

Crawled 1 page(s) on https://repos.ecosyste.ms.

