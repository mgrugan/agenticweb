# HeyLinky

Search opt-in digital business cards and resumes by skill, city or company. Read-only, no login.

Hosted MCP server `https://mcp.heylinky.ai/public/v1`, listed in the official MCP registry as `ai.heylinky/heylinky`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Vitrin türlerini göster** (`search.heylinky_get_showcase_types.get`): List public HeyLinky showcase types, supported filters and document languages. Use for capability questions, not to find a person.
- **Vitrin ara** (`search.heylinky_search_showcases.search`): Search public HeyLinky showcases by name or company. Ad soyad veya vitrin aramasında query sadece isim olsun. Tür belirtilmezse types gönderme. Kartvizit için types=[card], özgeçmiş için [resume]. For existence or list questions include ALL returned linksMarkdown entries immediately, one clickable link per result, even for the same name. Never combine identities or defer links. For requested card details (unvan, title), call get_showcase with detailArguments for a unique card before answering. If ambiguous ask which. All filters must match. Language filters documents, und means unspecified. Us
- **Uzman ara** (`search.heylinky_search_professionals.search`): Search published HeyLinky resumes for professionals by job title, skill, city or work mode. For “İzmir’de CRM uzmanı” use query CRM and city İzmir. Pass explicit skills separately. Language filters documents. Use search_showcases for named profile or card lookup. Cite source links. Match scores indicate text overlap only. Use language any unless explicitly filtered. Omit unspecified keys. Use returnedCount for the number of documents returned, not the number of details fetched.
