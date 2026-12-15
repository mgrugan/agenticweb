# LicitaPilot: licitaciones públicas de España

Licitaciones públicas de España: búsqueda, adjudicatarios, bajas, vencimientos y calculadoras.

Hosted MCP server `https://licitapilot.com/mcp`, listed in the official MCP registry as `com.licitapilot/licitaciones`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar licitaciones públicas** (`tools.licitaciones_buscar_licitaciones.get`): Busca licitaciones públicas de España por texto, provincia, sector CPV, organismo, estado e importe. Devuelve el total, una página de resultados (id, título, organismo, presupuesto, plazo) y el reparto por estado y sector. Usa `ver_licitacion` con el id para el detalle.
- **Ranking de empresas adjudicatarias** (`tools.licitaciones_ranking_adjudicatarias.get`): Empresas que más importe ganan en contratación pública: por sector, por provincia o por año. Sin filtros devuelve el ranking nacional global.
- **Contratos públicos que vencen pronto** (`tools.licitaciones_contratos_que_vencen.get`): Contratos en vigor que terminan en los próximos 18 meses y volverán a licitarse, con su adjudicatario actual: la forma de anticiparse a una licitación antes de que se publique.
- **Licitaciones planificadas (aún no publicadas)** (`tools.licitaciones_licitaciones_planificadas.get`): Contratos que los organismos han anunciado que van a licitar (anuncios de información previa publicados en la Plataforma de Contratación del Sector Público) y que aún no han salido a licitación: oportunidades antes de que se publiquen. No incluye los planes anuales de contratación del art. 28.4 LCSP que no se publican como anuncio previo.
- **Estadísticas de baja de adjudicación** (`tools.licitaciones_estadisticas_baja.get`): Cuánto se baja de media para ganar en cada sector: media, mediana, percentiles y % de bajas temerarias, calculado sobre adjudicaciones reales. Útil para fijar el precio de una oferta.
- **Licitaciones desiertas** (`tools.licitaciones_licitaciones_desiertas.get`): Tasa de licitaciones que quedan desiertas (sin adjudicar) por sector, provincia y mes.
