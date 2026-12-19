# Plan de estudio de IA con Codex

Objetivo: aprender a usar agentes al desarrollar software e integrar LLMs con herramientas, evaluaciones y recuperación de documentos. Dedicación estimada: cuatro semanas, 8–10 horas por semana.

Proyecto: asistente de diagnóstico de pedidos con datos ficticios. Usa Node.js, JavaScript con ES Modules, Fastify, Jest y un proveedor de LLM. Usa OpenTelemetry en la tercera semana.

## Cómo trabajar con Codex

Trabaja una actividad a la vez. Pídele a Codex que explique el concepto, te plantee un ejercicio y revise tu intento. Si te bloqueas, pide una pista antes de pedir la solución. Al cerrar cada sesión anota el avance, las verificaciones y el próximo paso en PROGRESO.md.

Prompt inicial:

> Lee este plan y actúa como mi mentor. Empecemos por la primera actividad pendiente. Explícame el objetivo, dame un ejercicio pequeño y sus criterios de aceptación. Quiero escribir la primera implementación. Cuando te muestre mi intento, revísalo y ayúdame a verificarlo. Usa JavaScript con ES Modules.

## Semana 1 · Fundamentos y Codex CLI

- [ ] Crea una API en Fastify con pedidos y eventos ficticios.
- [ ] Estudia tokens, ventana de contexto y salidas estructuradas. Genera un resumen que distinga el estado confirmado de una causa desconocida.
- [ ] Practica con Codex sobre un bug conocido de ordenamiento. Escribe un test que falle antes de corregirlo, revisa el diff y verifica que el test pase.

## Semana 2 · Function calling y workflows

- [ ] Define getOrderStatus y getOrderEvents con JSON Schema. Implementa el ciclo completo de llamada y devolución de resultados.
- [ ] Valida argumentos y verifica el acceso al pedido antes de ejecutar cada herramienta. Limita pasos y tiempo por solicitud.
- [ ] Compara la consulta directa de estado con el diagnóstico que combina estado e historial. Prueba pedido inexistente, acceso denegado, timeout y evidencia insuficiente.

## Semana 3 · Evaluación y operación

- [ ] Escribe pruebas de la lógica determinista con Jest y prepara 20 casos de evaluación del modelo en JSON.
- [ ] Mide elección de herramientas, respaldo de respuestas, latencia y costo. Compara dos versiones del prompt con los mismos casos.
- [ ] Instrumenta las llamadas al modelo y a las herramientas con OpenTelemetry.
- [ ] Ensaya una demo de 8 minutos que muestre un diagnóstico correcto, un fallo controlado y el criterio para usar una API directa o un agente.

## Semana 4 · RAG, embeddings y MCP

- [ ] Agrega runbooks ficticios, recupera fragmentos relevantes y cita la fuente en las respuestas. Distingue los hechos del pedido del procedimiento documentado.
- [ ] Prueba una recuperación equivocada e identifica si el fallo está en la búsqueda o en la respuesta.
- [ ] Si el flujo principal está evaluado, expón una herramienta de lectura mediante MCP.

## Aplicación personal

Reutiliza el flujo con documentos de LandTrust que puedas compartir con el proveedor elegido. Pregunta dónde se definió la evidencia para cada evaluación y qué decisiones siguen pendientes. Verifica que cada respuesta cite el archivo o sección que la respalda.

## Variante para una entrevista en 48 horas

Dedica 6–8 horas a getOrderEvents, los cinco casos (éxito, pedido inexistente, acceso denegado, timeout y evidencia insuficiente) y una demo breve.
