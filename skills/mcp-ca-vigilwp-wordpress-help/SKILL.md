# VigilWP

Hacked WordPress site help: recovery plan, plugin vulnerabilities, homepage check. FR/EN, read-only.

Hosted MCP server `https://vigilwp.ca/mcp`, listed in the official MCP registry as `ca.vigilwp/wordpress-help`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Plan the recovery of a hacked WordPress site** (`tools.wordpress_help_plan_hacked_site_recovery.get`): Returns an ordered recovery plan for a WordPress or WooCommerce site that is hacked or behaves as if it were: what to do first, what to leave alone, how to clean the site with or without a backup, and what to check afterward. Use it when someone describes signs of a hack on a site they own or manage. It gives instructions only and does not access the site.
- **Find out who can still get into a website** (`tools.wordpress_help_prepare_access_review.get`): Returns a checklist of the places where a former developer, agency, freelancer or employee may still have access to a website, a safe order for removing that access, and a short message to send them. Use it when someone changed suppliers, lost track of who has access, or wants to remove access without taking the site offline.
- **See VigilWP's services and prices** (`tools.wordpress_help_get_vigilwp_services.get`): Returns the paid services VigilWP sells, with current prices, what each one includes and how to ask for it. VigilWP is the company that runs this connector. Use it when someone asks what VigilWP offers or charges. It cannot place an order.
