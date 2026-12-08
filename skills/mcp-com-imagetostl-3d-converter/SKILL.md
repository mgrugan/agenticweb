# 3D Model and Image Conversion by imagetostl.com

Convert 3D models and images from your AI chat. Free, no sign-in.

Hosted MCP server `https://mcp.imagetostl.com/mcp`, listed in the official MCP registry as `com.imagetostl/3d-converter`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List formats** (`tools.n3d_converter_list_formats.get`): Answers questions about the 3D model and image formats this connector converts, and which pairs are available. Use this only to answer format questions. It is not a required step before converting a file. When the user wants to convert a file, call open_upload_panel instead, even if they have not chosen an output format. It converts 3D models, and images to images. It does not convert an image to a 3D model. When no input format is given, the result lists every input, output, and format (each with a category of 3d or image). When an input format is given, the result is that format's target lis
- **Open upload panel** (`tools.n3d_converter_open_upload_panel.get`): Shows an in-chat upload panel that converts a file the user chooses. Call this as soon as the user wants to convert a file, even if they have not chosen an output format or said which file yet. The panel lets them pick the file and the format. Do not ask the user for the format first, and do not call list_formats first. The panel then uploads the file and starts the conversion using create_upload_link and start_conversion, and reports back with upload_id and job_id. For a file the user has locally or has attached in chat, when no public URL is given, this panel is the supported path; this tool
