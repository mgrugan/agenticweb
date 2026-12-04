# Brainiall Image

Background removal, upscaling, face restore, document OCR, table extraction, visual understanding.

Hosted MCP server `https://api.brainiall.com/mcp/image/mcp`, listed in the official MCP registry as `com.brainiall/image`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check Image Service** (`tools.image_check_image_service.get`): Check health status of Image API services and loaded models. Returns: dict with keys: - status (str): 'healthy' or error state - models (dict): Loaded model status per capability - version (str): API version
