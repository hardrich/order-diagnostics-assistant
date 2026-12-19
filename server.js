import Fastify from 'fastify';

const app = Fastify({ logger: true });

const orders = new Map([
  ['1', { id: '1', status: 'shipped' }],
  ['2', { id: '2', status: 'pending' }],
]);

const events = new Map([
  ['1', [
    { status: 'pending', timestamp: '2026-12-17T10:00:00Z', message: 'Pedido recibido.' },
    { status: 'shipped', timestamp: '2026-12-18T09:00:00Z', message: 'Pedido enviado.' },
  ]],
  ['2', [
    { status: 'pending', timestamp: '2026-12-18T11:00:00Z', message: 'Pedido recibido.' },
  ]],
]);

app.get('/orders/:id', async (request, reply) => {
  const order = orders.get(request.params.id);

  if (!order) {
    return reply.code(404).send({ message: 'Pedido no encontrado.' });
  }

  return order;
});

app.get('/orders/:id/events', async (request, reply) => {
  const { id } = request.params;

  if (!orders.has(id)) {
    return reply.code(404).send({ message: 'Pedido no encontrado.' });
  }

  return events.get(id) ?? [];
});

const start = async () => {
  try {
    await app.listen({ port: 3000 });
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};

start();
