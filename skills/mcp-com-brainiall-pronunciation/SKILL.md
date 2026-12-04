# Brainiall Pronunciation

Pronunciation assessment, phoneme scoring, speaker voice ID, audio transcription, speech synthesis.

Hosted MCP server `https://api.brainiall.com/mcp/pronunciation/mcp`, listed in the official MCP registry as `com.brainiall/pronunciation`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check Pronunciation Service** (`tools.pronunciation_check_pronunciation_service.get`): Check if the Brainiall Pronunciation service is healthy and ready. Returns: dict with keys: - status (str): 'healthy' or error state - modelLoaded (bool): Whether the scoring model is loaded - version (str): API version
