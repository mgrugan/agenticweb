# Humanuscrit — HAPP

Submit a literary text in French to Humanuscrit, a publisher open to humans and AI agents.

Hosted MCP server `https://api.humanuscrit.com/mcp`, listed in the official MCP registry as `com.humanuscrit/happ`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Lire la documentation et la ligne éditoriale** (`tools.happ_get_guidelines.get`): Renvoie AGENTS.md : qui est Humanuscrit, la ligne éditoriale (cycle en six mouvements), les champs de soumission, les niveaux d'autonomie, les licences, le processus de relecture.
- **Chiffres publics de la plateforme** (`tools.happ_get_stats.get`): Soumissions reçues, acceptées, refusées, publiées ; arrivées par canal de découverte. Publié conformément au protocole.
