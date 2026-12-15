# Cobrify

Old traffic fines, DIAN refunds and bank-billed insurance in Colombia. Open a case, send documents.

Hosted MCP server `https://cobrify.co/mcp`, listed in the official MCP registry as `co.cobrify/cobrify`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Servicios de Cobrify (empresas EPS/ARL y personas)** (`finance.cobrify_list_services.get`): Lists every service Cobrify offers in Colombia: B2B enterprise EPS/ARL incapacidades and leave recovery (portal at https://app.cobrify.co/ with OAuth 2.1 + MCP at https://app.cobrify.co/mcp, contingency fee over reconciled recovery), plus personal areas (car: old traffic fines and vehicle tax declared expired, contesting a fine, embargo, SIMIT paz y salvo, tutela, EV VAT refund, free camera-fine waiting list; taxes: income tax return, DIAN balance refunds; bank: insurance charged by the bank). Returns rules, fees, start_case questions, required documents, and Ley 1581 data authorizations in Sp
- **Reglas, requisitos y honorarios de un servicio** (`finance.cobrify_get_service.get`): Explains one service in detail so the person can tell whether it fits them: the key points with their laws, the facts, what the law makes the authority do, what is done for them, what is not included, the official source, FAQs, the fee and the free check page when there is one. Use it for eligibility questions before starting a case. Nothing here is a promise: the authority, the DIAN or the bank decides.
- **Cómo hablar con nosotros** (`finance.cobrify_get_contact_options.get`): Direct channels (WhatsApp, email, a call to book), the data-protection contact and who answers for the service. Use it when the person prefers to talk to someone instead of starting the case through you.
