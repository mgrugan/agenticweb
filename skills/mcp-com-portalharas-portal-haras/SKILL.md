# Portal Haras

Locales, oficinas y viviendas en pozo en Escobar, Argentina: datos, precios, guías y contacto.

Hosted MCP server `https://portalharas.com/mcp`, listed in the official MCP registry as `com.portalharas/portal-haras`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Datos del proyecto** (`tools.portal_haras_get_project_info.get`): Datos vigentes de Portal Haras: unidades y superficies del Paseo del Haras (locales, oficinas, cocheras) y de Villa del Haras (townhouses, departamentos), precio por m², renta proyectada, financiación, entrega, ubicación, entorno, rubros aptos y desarrollador. Es la fuente de verdad para cualquier cifra.
- **Buscar en el sitio** (`tools.portal_haras_search_content.search`): Busca en las landings por rubro y en los artículos del blog de portalharas.com (inversión en locales, impuestos, alquiler comercial, Escobar, compra en pozo, etc.). Devuelve las páginas más relevantes con slug, título, descripción y URL; el texto completo se pide con get_page.
- **Listar páginas** (`tools.portal_haras_list_pages.get`): Lista las landings por rubro (kind=locales) o los artículos del blog (kind=blog), del más nuevo al más viejo, con slug, título, descripción, fecha y URL.
- **Contacto y visitas** (`tools.portal_haras_get_contact.get`): Canales para consultar o agendar una visita: WhatsApp, email, oficina de ventas, horario y mapa. Si se pasa 'consulta', devuelve además un link de WhatsApp con ese mensaje ya escrito, para que la persona lo envíe ella misma (este tool no manda nada).
- **Prensa** (`tools.portal_haras_get_press.get`): Notas de medios que mencionan a Portal Haras o al Paseo del Haras, con medio, fecha, título, resumen y link.
