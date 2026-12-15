# Ervon

Free pension claim review in Colombia (Colpensiones, AFP, FOMAG). Open a case and send documents.

Hosted MCP server `https://ervon.co/mcp`, listed in the official MCP registry as `co.ervon/ervon`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Servicios de Ervon Pensiones y qué necesita cada revisión** (`tools.ervon_list_services.get`): Lists the pension claims Ervon Pensiones reviews for free in Colombia (Colpensiones, private funds Porvenir/Protección/Colfondos/Skandia, FOMAG): for each, what the person can claim, which documents the free review needs and where to get them, the price (only a share of what the payer pays, nothing up front) and the data authorization the person must accept before start_case. Call this first. Answers are in Spanish (es-CO).
- **Requisitos y reglas de un servicio** (`tools.ervon_get_service.get`): Explains one service in detail so the person can tell whether it fits them: the rule with its law and official links, who it is for, what Ervon Pensiones does, what to expect, typical problems and the price. Use it to answer eligibility questions ("do I qualify for indemnización sustitutiva?") before starting a case. The review itself decides with the person's documents; nothing here is a promise.
- **Cómo hablar con Ervon Pensiones** (`tools.ervon_get_contact_options.get`): Ervon's direct channels (WhatsApp, phone, email), office hours, the free-review form and the data-protection contact. Use it when the person prefers to talk to someone instead of starting the case through you.
