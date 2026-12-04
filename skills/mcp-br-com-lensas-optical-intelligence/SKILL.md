# br.com.lensas/optical-intelligence

Optical education, prescription transposition, horizontal decentration and approximate prism. PT/EN.

Hosted MCP server `https://lensas.com.br/optical-api/mcp`, listed in the official MCP registry as `br.com.lensas/optical-intelligence`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_optical_knowledge** (`tools.optical_intelligence_search_optical_knowledge.search`): Search public optical education in Portuguese or English. Returns source excerpts, not medical advice or customer records.
- **get_optical_topic** (`tools.optical_intelligence_get_optical_topic.get`): Read a public optical topic by stable ID with references, related topics and limitations.
- **transpose_prescription** (`tools.optical_intelligence_transpose_prescription.get`): Transpose sphere/cylinder notation without changing the prescription. Dioptres and degrees; axis 0–180. Does not diagnose or generate prescriptions.
- **calculate_decentration** (`tools.optical_intelligence_calculate_decentration.get`): Symmetric boxing frame only: (A + bridge)/2 minus monocular PD, per eye, in mm. Positive nasal; negative temporal. No vertical or prescribed prism compensation.
- **calculate_prism** (`tools.optical_intelligence_calculate_prism.get`): Educational Prentice approximation: absolute meridional power times displacement in cm. Returns magnitude only, no base direction or prescription recommendation.
