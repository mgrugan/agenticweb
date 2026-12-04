# 3D Model and Image Conversion by imagetostl.com

Convert 3D models and images from your AI chat. Free, no sign-in.

Hosted MCP server `https://mcp.imagetostl.com/mcp`, listed in the official MCP registry as `com.imagetostl/3d-converter`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List formats** (`tools.n3d_converter_list_formats.get`): Lists the 3D model and image formats this connector converts, and which pairs are available. It converts 3D models, and images to images. It does not convert an image to a 3D model. formats gives each id a category of 3d or image. STEP (.step and .stp) is an input and is not an output. SKP, IGES, 3DM, DXF, other CAD, documents, video, and ABC as an input stay excluded. An uploaded file can be up to 50 MB. A file given as a URL can be up to 100 MB; the conversion API enforces that.
