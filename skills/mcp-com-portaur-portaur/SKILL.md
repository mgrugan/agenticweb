# Portaur

Ask Portaur about its services and leave a message or callback request for the team.

Hosted MCP server `https://portaur.com/mcp`, listed in the official MCP registry as `com.portaur/portaur`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Portaur** (`tools.portaur_about_portaur.get`): Returns facts about Portaur LLC, the company behind portaur.com: who it is, its mission, its founder, how to reach it, and the public pages that say more. Read only. The facts are the ones Portaur publishes on its own site. It never returns prices, client names or anything private.
- **List Portaur services** (`tools.portaur_list_services.get`): Lists the services Portaur offers, each with its name, a plain language summary and a fuller description, exactly as portaur.com states them. Read only. It never returns prices; pricing_approach explains how pricing works.
- **How to reach Portaur** (`tools.portaur_contact_options.get`): Explains the ways to reach a person at Portaur and what each needs: a written message, a request for a phone call back, or an email. It also explains the confirmation email that follows a request. Read only. Call it before send_message or request_callback to learn what to ask the person for.
- **How Portaur prices work** (`tools.portaur_pricing_approach.get`): Explains how Portaur prices its work. Read only. It returns no figures: Portaur never quotes a price through an assistant, and every project is scoped with a person.
