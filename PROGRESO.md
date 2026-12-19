# Progreso

## Avance verificado

- Se inicializó el proyecto con npm y se instaló Fastify.
- Se configuró `package.json` para usar ES Modules con `"type": "module"` y se agregó `.gitignore` para excluir `node_modules/`.
- Se implementaron en `server.js` las rutas `GET /orders/:id` y `GET /orders/:id/events`, con pedidos y eventos ficticios en memoria.
- Se probaron manualmente ambas rutas con pedidos existentes y con un pedido inexistente; las rutas respondieron correctamente y devolvieron `404` cuando correspondía.

## Próximo ejercicio

Estudiar tokens, ventana de contexto y salidas estructuradas. Generar un resumen de un pedido que distinga el estado confirmado de una causa desconocida.
