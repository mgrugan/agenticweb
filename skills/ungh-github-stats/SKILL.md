# UNGH GitHub Project Stats

Look up any public GitHub project without signing in: stars, forks, watchers, top contributors, and all projects of an organisation.

- **Category:** developer
- **Website:** https://github.com/unjs/ungh
- **API:** https://ungh.cc
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### All public projects of an organisation with their stars

`developer.ungh_github_stats_orgs.get` · `GET /orgs/{org}/repos` · passed 3/3 live tests, ~177 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `org` | yes | string | `"vercel"` |

Example:

```json
{
  "action": "developer.ungh_github_stats_orgs.get",
  "inputs": {
    "org": "vercel"
  }
}
```

### Stars, forks, watchers and description of a project

`developer.ungh_github_stats_repos.get` · `GET /repos/{owner}/{repo}` · passed 3/3 live tests, ~212 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `owner` | yes | string | `"django"` |
| `repo` | yes | string | `"django"` |

Example:

```json
{
  "action": "developer.ungh_github_stats_repos.get",
  "inputs": {
    "owner": "django",
    "repo": "django"
  }
}
```

### Top contributors of a project with contribution counts

`developer.ungh_github_stats_repos2.get` · `GET /repos/{owner}/{repo}/contributors` · passed 3/3 live tests, ~215 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `owner` | yes | string | `"django"` |
| `repo` | yes | string | `"django"` |

Example:

```json
{
  "action": "developer.ungh_github_stats_repos2.get",
  "inputs": {
    "owner": "django",
    "repo": "django"
  }
}
```

### Star count of a project

`developer.ungh_github_stats_repos3.get` · `GET /stars/{owner}/{repo}` · passed 3/3 live tests, ~202 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `owner` | yes | string | `"django"` |
| `repo` | yes | string | `"django"` |

Example:

```json
{
  "action": "developer.ungh_github_stats_repos3.get",
  "inputs": {
    "owner": "django",
    "repo": "django"
  }
}
```

## Site map

Crawled 3 page(s) on https://github.com.
Forms found: 3 (0 search).
OpenSearch: https://github.com/opensearch.xml
Publishes llms.txt.

