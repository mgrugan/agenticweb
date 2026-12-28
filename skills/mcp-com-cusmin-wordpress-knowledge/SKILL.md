# Cusmin WordPress knowledge

Tested WordPress admin knowledge: menus, roles, toolbar, login, errors, WordPress/PHP compatibility.

Hosted MCP server `https://cusmin.com/api/v1/mcp`, listed in the official MCP registry as `com.cusmin/wordpress-knowledge`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search WordPress admin knowledge** (`tools.wordpress_knowledge_search_knowledge.search`): Search checked WordPress admin knowledge: solutions, anti-patterns, admin menu slugs, capabilities and screens. Returns short results with ids; use get_knowledge for the full entry.
- **WordPress release facts** (`tools.wordpress_knowledge_wp_release.get`): A WordPress version or branch: release date, newest point release, minimum PHP and MySQL, wordpress.org status (latest, outdated, insecure) and whether the line still gets security fixes. Give php to check the minimum and to get our lab result for that WordPress and PHP pair (works, notices, partly-broken, broken, with the PHP log counts) and whether that PHP still gets security fixes. Without a version: the newest branches.
