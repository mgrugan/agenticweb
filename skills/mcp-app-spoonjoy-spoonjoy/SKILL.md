# Spoonjoy

Your personal recipe kitchen: save, fork, and cook recipes, build cookbooks, and shopping lists.

Hosted MCP server `https://spoonjoy.app/mcp`, listed in the official MCP registry as `app.spoonjoy/spoonjoy`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Health check** (`tools.spoonjoy_health.get`): Check Spoonjoy API readiness and whether the caller can use owner-scoped write operations.
- **Authentication status** (`tools.spoonjoy_auth_status.get`): Report the current Spoonjoy MCP authentication state, the scopes the person allowed this connection, and how an agent should obtain delegated access without asking for raw user credentials.
- **Search recipes** (`tools.spoonjoy_search_recipes.search`): Full-text search Spoonjoy recipes by title, description, source URL, steps and ingredients, optionally limited to one chef by username, or to your own recipes by your own chefEmail. Each result carries cookCount and forkCount; when suggesting what to cook, favour recipes people have cooked and forked, and say so. When nothing found fits what the person asked for, don't stretch a poor match: write them a new recipe from their own past cooks and notes, tell them why nothing fitted and which cooks and notes it draws on, and save it with create_recipe. Signed in, find their cooks with list_spoons_
