# Deveserisso

Críticas de filmes e séries em português, com recomendação por clima, gênero e streaming.

Hosted MCP server `https://deveserisso.com.br/mcp`, listed in the official MCP registry as `br.com.deveserisso/deveserisso`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What to watch today, with Deveserisso reviews** (`tools.deveserisso_recomendar_para_hoje.get`): Suggests films and series with a published review on deveserisso.com.br to watch right now, based on the mood the user wants, genre, film or series, and the streaming service they have. Pass parecido_com with a title the user liked to get similar titles from the site. Shows poster cards with rating and where to watch, with buttons to refine the list. Use it when the user asks for a recommendation of what to watch, even without giving a title or any filter. Titles and reviews are in Brazilian Portuguese.
- **Subscribe to the Deveserisso newsletter** (`tools.deveserisso_assinar_newsletter.get`): Opens, inside the conversation, the signup form for the weekly newsletter of deveserisso.com.br, with film, series and TV schedule recommendations. Nobody is subscribed until the person confirms their email with the button in the form. Use it when the user wants to receive recommendations by email or asks for the newsletter.
