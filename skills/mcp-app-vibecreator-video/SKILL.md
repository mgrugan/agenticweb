# VibeCreator

Turn an idea into a short animated video (stories, explainers, maps) that plays in your browser.

Hosted MCP server `https://vibecreator.app/mcp`, listed in the official MCP registry as `app.vibecreator/video`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **VibeCreator script format** (`media.video_get_script_format.get`): Returns the full guide for writing a VibeCreator video script (one JSON object): fields, rules, places, poses, emotions, kinds of video and visual styles.
- **VibeCreator visual styles** (`media.video_list_styles.get`): Lists the visual styles a video can use (id, name, look and what it is good for).
