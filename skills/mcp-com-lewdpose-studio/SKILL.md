# LewdPose Studio

Search pose references and generate AI images and videos in LewdPose Studio for adults.

Hosted MCP server `https://lewdpose.com/mcp`, listed in the official MCP registry as `com.lewdpose/studio`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_models** (`search.studio_list_models.get`): List published image or video models with their starting price in microcredits. Use get_model for settings and quote_generation for the actual request.
- **search_poses** (`search.studio_search_poses.search`): Search mannequin pose references by name, category, angle or series. Each page contains up to eight poses with full-resolution views and available depth maps. The expressive and couple series require explicit selection and an authorized adult account.
