# JointLens

Browser-local MRI, CT, X-ray & dental CBCT DICOM viewer, converters, anonymizer & imaging guides.

Hosted MCP server `https://jointlens.ai/mcp`, listed in the official MCP registry as `ai.jointlens/jointlens`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Open a JointLens imaging tool** (`tools.jointlens_jointlens_open_tool.get`): Use this when the user wants to open, view, convert or anonymize their own MRI, CT, X-ray or DICOM imaging files in a JointLens tool. It shows a private card where the user adds files, which are opened on their own device and never sent to the chat or to JointLens servers. It does not look up articles (that is what jointlens_search_guides does). Do not use it to diagnose, to read or interpret the user's images, or for emergencies.
- **Search JointLens guides** (`tools.jointlens_jointlens_search_guides.search`): Use this when the user asks what a joint condition, imaging finding or scan term means and wants reading material. It searches the English JointLens condition and article guides and returns up to 8 links to the matching pages. It does not open files or viewers (that is what jointlens_open_tool does). Do not use it to diagnose, to read or interpret the user's images, or for emergencies.
