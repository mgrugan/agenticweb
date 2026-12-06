# OpenSSF Scorecard

Automated security health score for an open-source project on GitHub: code review, maintenance, pinned dependencies, branch protection and more, each scored out of 10.

- **Category:** security
- **Website:** https://api.securityscorecards.dev/
- **API:** https://api.securityscorecards.dev
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get the security scorecard for a GitHub repository

`security.openssf_scorecard_open_source.get` · `GET /projects/github.com/{org}/{repo}` · passed 3/3 live tests, ~19 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `org` | yes | string | `"kubernetes"` |
| `repo` | yes | string | `"kubernetes"` |

Example:

```json
{
  "action": "security.openssf_scorecard_open_source.get",
  "inputs": {
    "org": "kubernetes",
    "repo": "kubernetes"
  }
}
```

## Site map

Crawled 1 page(s) on https://api.securityscorecards.dev.

