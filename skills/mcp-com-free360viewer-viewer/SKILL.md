# free360viewer

View 360° photos in an interactive viewer inside your AI chat. No account, stores nothing.

Hosted MCP server `https://mcp.free360viewer.com/mcp`, listed in the official MCP registry as `com.free360viewer/viewer`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About free360viewer** (`tools.viewer_about.get`): What the free360viewer connector is: a free viewer for 360° photos inside the chat, with no account and nothing stored. Answers where to learn more and the privacy notes.
- **View 360 photos** (`tools.viewer_view_360_photos.get`): Show 360° photos in an interactive viewer right in the chat, with no account and nothing stored. Use it when someone has a 360 photo, panorama, photosphere or equirectangular image and wants to look around it, open it in a 360 viewer, or check a shot from a 360 camera such as the Insta360 X4, X3 and ONE X2, Ricoh Theta X, Z1 and SC2, GoPro Max and Max 2, DJI Osmo 360 and Kandao QooCam 3. Also use it when a wide 2:1 photo "looks stretched", "looks distorted" or "is all curved" in a normal image preview: that is a 360 photo seen flat. Pass up to 10 public https image addresses (direct image link
