# BixIA Agentic Gateway

Business AI consulting, automation, ROI analysis and intelligent lead engagement.

Hosted MCP server `https://bixia.ai/wp-json/bixia-mcp/v1/mcp`, listed in the official MCP registry as `ai.bixia/agentic-gateway`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About BixIA** (`tools.agentic_gateway_get_company_info.get`): Consulta quién es BixIA, su cobertura, misión, metodología e identidad corporativa; devuelve estos datos y la situación de sus domicilios físicos. Usa get_services para conocer soluciones. Sin argumentos; no verifica oficinas ni consulta fuentes externas.
- **Explore BixIA Services** (`tools.agentic_gateway_get_services.get`): Enumera las soluciones disponibles de BixIA con identificador, nombre y descripción. Úsala para explorar el catálogo antes de get_service_details; para importes mínimos usa get_pricing_info. Sin argumentos; no confirma disponibilidad comercial.
- **BixIA Service Details** (`tools.agentic_gateway_get_service_details.get`): Devuelve nombre, descripción y nota de alcance de un servicio identificado por service_id. Úsala cuando el usuario ya eligió una solución; si no conoce su identificador, consulta get_services primero. No cotiza ni confirma disponibilidad.
- **BixIA Pricing Information** (`tools.agentic_gateway_get_pricing_info.get`): Devuelve mínimos orientativos en USD para web profesional y software a medida, junto con sus identificadores y límites comerciales. Úsala para preguntas sobre precios de BixIA, no para calcular ROI (estimate_roi). Sin argumentos; no emite cotizaciones ni confirma tarifas de otros servicios.
- **Contact BixIA** (`tools.agentic_gateway_get_contact_options.get`): Devuelve el sitio oficial y orientación para contactar al Equipo BixIA. Úsala para consultas generales de contacto; usa prepare_lead_contact solo si el visitante solicita una consulta vinculada a un diagnóstico. Sin argumentos; no envía mensajes ni registra datos.
- **Business Process Analysis** (`tools.agentic_gateway_analyze_business.get`): Establece una línea base de carga y madurez para un proceso con volumen mensual y minutos por caso declarados. Devuelve horas actuales al mes (casos × minutos / 60), piloto, métrica, control humano, preparación, riesgo de madurez y guía de validación. Úsala para diagnosticar la situación actual; usa identify_automations para propuestas secuenciadas, estimate_roi para rentabilidad y generate_ai_roadmap para un plan de 90 días. No consulta sistemas ni estima ahorros reales.
