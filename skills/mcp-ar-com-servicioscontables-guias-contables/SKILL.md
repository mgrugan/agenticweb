# Servicios Contables · Guías para empresas

Guías para empresas argentinas que contratan o cambian de contador. Solo lectura.

Hosted MCP server `https://servicioscontables.com.ar/mcp`, listed in the official MCP registry as `ar.com.servicioscontables/guias-contables`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Guías contables del sitio** (`tools.guias_contables_guias_contables.get`): Lista las guías de Servicios Contables para empresas que contratan un estudio o cambian de contador, con el resumen de cada una y su dirección. Para leer una completa, usá guia_contable con su identificador.
- **Leer una guía contable** (`tools.guias_contables_guia_contable.get`): Texto completo de una guía de Servicios Contables: lo esencial, secciones, preguntas frecuentes y las normas oficiales consultadas, con el enlace a cada una. No incluye importes, porcentajes ni fechas.
- **Documentación a pedir al cambiar de contador** (`tools.guias_contables_documentacion_para_traspaso.get`): Lista de la documentación y los accesos que una empresa de Argentina debería reunir al cambiar de contador, según el tipo de sociedad (srl, sa, sas, o unipersonal: persona humana titular de una empresa) y si tiene empleados. Cada ítem indica la guía del sitio que lo explica. Es una lista general, sin plazos.
