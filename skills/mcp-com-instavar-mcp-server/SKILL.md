# Instavar Video Templates and Studio

Free Remotion and HyperFrames templates and creative guides; optional hosted Studio workflows.

Hosted MCP server `https://instavar.com/api/mcp/templates`, listed in the official MCP registry as `com.instavar/mcp-server`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get a visual communication guide** (`media.mcp_server_get_creative_guide.get`): Read practical guidance before drafting concise plain or poetic copy, choosing carousel stories, designing visuals or recording human feedback. Returns guidance for the calling assistant to apply, not generated copy or saved feedback. Omit guideId to list guides.
- **Prepare an announcement in Remotion or HyperFrames** (`media.mcp_server_prepare_announcement.get`): Prepare one paired announcement-card-v1 template, continue its caller-held project, edit copy or switch frameworks. Returns source files for local rendering. For the paired announcement-card-v1 or a HyperFrames announcement request, use prepare_announcement. Never infer a framework from creative wording. Omit framework unless the user explicitly chooses one or says no preference. If needs-selection, ask the user. Continue with the latest returned project and expectedRevision; apply edits through edits before switching. Keep the returned project document for later calls. Never describe this cal
- **Prepare a template video in Remotion or HyperFrames** (`media.mcp_server_prepare_video_template.get`): Validate one VideoSpec against the paired template contract and return local source for the chosen framework, or switch an existing project's framework. For a VideoSpec template in Remotion or HyperFrames, use prepare_video_template with the VideoSpec. Never infer a framework from creative wording; omit framework unless the user chose one or said no preference, and ask the user on needs-selection. Continue with the returned project: edit project.spec, then call again to regenerate or to switch frameworks. A rejected field is unsupported in both frameworks; fix it rather than dropping it. The t
- **Get video capabilities** (`media.mcp_server_get_capabilities.get`): Call first. Reports public planning features and optional account features. Public access metadata does not indicate session authentication; use list_video_projects to verify private read access.
- **List carousel templates** (`media.mcp_server_list_carousel_templates.get`): List the account-free editorial carousel story structures.
- **Get CarouselDeck schema** (`media.mcp_server_get_carousel_schema.get`): Return the JSON Schema for deterministic Instavar carousel decks.
