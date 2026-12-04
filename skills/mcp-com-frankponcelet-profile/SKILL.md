# com.frankponcelet/profile

Read-only MCP server for Frank Poncelet: profile, career, projects, speaking, expertise, persona.

Hosted MCP server `https://frankponcelet.com/api/mcp`, listed in the official MCP registry as `com.frankponcelet/profile`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Profile** (`tools.profile_get_profile.get`): Frank Poncelet's identity: name, role, location, official social links, and biography.
- **Career timeline** (`tools.profile_get_career.get`): Career timeline chapters (Air Force → education → ING → Web3). Optionally filter by era or chapter title.
- **Projects** (`tools.profile_get_projects.get`): Selected work. Optionally filter by tag (AI, Fintech, Blockchain, NFT).
- **Speaking engagements** (`tools.profile_get_speaking.get`): Conference talks and panels. Optionally filter by year (e.g. '2024').
- **Expertise** (`tools.profile_get_expertise.get`): Domains Frank works in, plus the areas his projects cover.
- **Work with Frank** (`tools.profile_get_engagement.get`): How to work with Frank: services offered, what he does not do, and contact paths.
