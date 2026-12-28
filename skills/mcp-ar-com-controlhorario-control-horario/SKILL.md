# Control Horario · un día de trabajo

Control horario: fichada desde el celular, turnos, horas extra y ausencias. Solo lectura.

Hosted MCP server `https://controlhorario.com.ar/mcp`, listed in the official MCP registry as `ar.com.controlhorario/control-horario`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Guías de control horario del sitio** (`tools.control_horario_temas_de_control_horario.get`): Índice de las guías de controlhorario.com.ar: identificador, nombre, de qué trata cada una y su dirección. El texto entero de una guía se pide con tema_de_control_horario.
- **Leer una guía de control horario** (`tools.control_horario_tema_de_control_horario.get`): Una guía de controlhorario.com.ar completa: bajada, lo esencial, secciones ubicadas en un momento del día (antes del turno, entrada, pausa, salida, después) con lo que registra el sistema y lo que decide la empresa, preguntas frecuentes y normas oficiales con su enlace. Recargos, límites y plazos no figuran: hay que leerlos en esas normas.
