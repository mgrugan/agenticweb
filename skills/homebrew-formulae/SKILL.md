# Homebrew Packages

Look up any Mac or Linux tool or app distributed through Homebrew and see how many times it was installed in the last 30, 90 and 365 days.

- **Category:** developer
- **Website:** https://formulae.brew.sh/docs/api/
- **API:** https://formulae.brew.sh
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### A command-line tool: description, version, licence and install counts

`developer.homebrew_formulae_packages.get` · `GET /api/formula/{name}.json` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"wget"` |

Example:

```json
{
  "action": "developer.homebrew_formulae_packages.get",
  "inputs": {
    "name": "wget"
  }
}
```

### A desktop app: description, version, homepage and install counts

`developer.homebrew_formulae_packages2.get` · `GET /api/cask/{name}.json` · passed 3/3 live tests, ~42 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"firefox"` |

Example:

```json
{
  "action": "developer.homebrew_formulae_packages2.get",
  "inputs": {
    "name": "firefox"
  }
}
```

## Site map

Crawled 3 page(s) on https://formulae.brew.sh.

