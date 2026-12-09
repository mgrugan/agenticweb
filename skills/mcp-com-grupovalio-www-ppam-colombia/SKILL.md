# VALIO — PPAM, SGSPAM & Seguridad de Procesos Colombia

Calcula Regla de la Suma PPAM (Decreto 1347/2021), umbrales Anexo 3 y normativa SGSPAM Colombia.

Hosted MCP server `https://www.grupovalio.com/api/public/mcp`, listed in the official MCP registry as `com.grupovalio.www/ppam-colombia`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Consultar Anexo 3 y Normativa PPAM / SGSPAM Colombia** (`tools.ppam_colombia_consultar_anexo3_y_normas_pp.get`): Consulta sustancias químicas peligrosas del Anexo 3 del Decreto 1347 de 2021 (umbrales en toneladas métricas, CAS y grupo de peligro) y fichas técnicas de las normas colombianas de Seguridad de Procesos, PPAM, SGSPAM/SGPAM y QRA (Dec. 1347/2021, Res. 4979/2024, Res. 5492/2024, Res. 3687/2025, Res. 0559/2022 UNGRD, Res. 0773/2021, Res. 1890/2025, Res. 2091/2026).
- **Consultar Sustancias del Apéndice A — Dow F&EI (7th Ed.)** (`tools.ppam_colombia_consultar_sustancias_dow_fei.get`): Busca entre las 328 sustancias químicas del Apéndice A de la Guía Dow Fire & Explosion Index (7ª Ed., AIChE) devolviendo Material Factor (MF), calor de combustión Hc (BTU/lb), clasificación NFPA 704 (NH, NF, NR), Flash Point y Boiling Point.
- **Calculador Oficial Dow Fire & Explosion Index (F&EI)** (`tools.ppam_colombia_calcular_indice_dow_fei.get`): Calcula determinísticamente el Dow F&EI, F1, F2, F3, Radio y Área de Exposición, Factor de Daño (ecuaciones cúbicas Apéndice E), Base MPPD, Actual MPPD tras créditos de ingeniería (C1*C2*C3), días de parada MPDO (Figura 9) y Lucro Cesante (BI).
