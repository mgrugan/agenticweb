# EcoPlaza MCP

Read-only MCP for EcoPlaza, Peruvian commercial real estate: projects, units, advisor contact.

Hosted MCP server `https://ecodashboard.iterruptivo.com/api/mcp`, listed in the official MCP registry as `com.iterruptivo.ecodashboard/ecoplaza-mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Listar proyectos EcoPlaza** (`tools.ecoplaza_mcp_listar_proyectos.get`): Lista los proyectos comerciales activos de EcoPlaza (mercados, urbanizaciones y proyectos de departamentos) con su nombre, tipo, slug y logo. Usa esta tool primero para descubrir que proyectos existen antes de pedir informacion detallada o buscar locales disponibles. NO incluye precios ni financiamiento.
- **Buscar locales disponibles** (`tools.ecoplaza_mcp_buscar_locales_disponibles.get`): Busca locales/puestos disponibles (rack comercial) en los proyectos de EcoPlaza, filtrando opcionalmente por proyecto, rango de area en m2 y piso. Devuelve codigo, piso y area de cada local, paginado (maximo 25 resultados por pagina). NO incluye precios: para eso usa consultar_precios_o_financiamiento.
- **Consultar precios o financiamiento** (`tools.ecoplaza_mcp_consultar_precios_o_financia.get`): ESTA ES LA TOOL CORRECTA cuando el usuario pregunta por precio, costo, cuanto cuesta, financiamiento, credito, cuotas, inicial o forma de pago de un local o proyecto de EcoPlaza. NUNCA devuelve cifras: EcoPlaza conversa precios y financiamiento directamente con un asesor humano en el proyecto. Devuelve un mensaje de derivacion amable, la ubicacion/horario del proyecto (si se indica) y el contacto de WhatsApp para coordinar una visita.
- **Contactar asesor comercial** (`tools.ecoplaza_mcp_contactar_asesor_comercial.get`): Genera un link de WhatsApp pre-armado hacia el equipo comercial de EcoPlaza ("Gustavito") para coordinar una visita o resolver dudas. NO envia ningun mensaje: solo construye el enlace para que el usuario humano lo abra. Usa el parametro opcional mensaje_interes para personalizar el texto pre-armado.
