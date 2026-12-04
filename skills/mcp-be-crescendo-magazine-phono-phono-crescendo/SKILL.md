# Phono.Crescendo — Crescendo Magazine

Crescendo Magazine's classical record reviews (Belgium, since 1993): 5,000+ reviews, ICMA awards.

Hosted MCP server `https://phono.crescendo-magazine.be/mcp`, listed in the official MCP registry as `be.crescendo-magazine.phono/phono-crescendo`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Chercher des critiques de disques** (`tools.phono_crescendo_chercher_critiques.get`): Recherche dans plus de 5 000 critiques de disques de musique classique publiées par Crescendo Magazine (Belgique) depuis 1993. Tous les critères sont facultatifs et combinables (ex. « Bach chez Harmonia Mundi », « Mahler par Paavo Järvi », « les Jokers de 2024 », « Winterreise »). Renvoie titre, label, année, compositeurs, distinction éventuelle (Millésime, Joker) et lien vers la critique complète.
- **Palmarès des ICMA** (`tools.phono_crescendo_palmares_icma.get`): Palmarès des International Classical Music Awards (ICMA, depuis 2011), dont Crescendo Magazine est membre du jury : prix spéciaux et enregistrements primés, par année, compositeur, interprète ou label (critères combinables), avec lien vers la critique Crescendo quand le disque a été chroniqué.
