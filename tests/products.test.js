const request = require('supertest');
const app = require('../src/app');

async function getToken() {
  await request(app).post('/api/auth/register').send({ username: 'axel', password: '123456' });
  const r = await request(app).post('/api/auth/login').send({ username: 'axel', password: '123456' });
  return r.body.token;
}

describe('Products CRUD (protected)', () => {
  test('reject without token', async () => {
    const r = await request(app).get('/api/products');
    expect(r.status).toBe(401);
  });

  test('create -> list -> update -> delete', async () => {
    const token = await getToken();

    const created = await request(app)
      .post('/api/products')
      .set('Authorization', `Bearer ${token}`)
      .send({ nombre: 'Coca Cola', descripcion: '600ml', precio: 18.5, stock: 10, categoria: 'Bebidas' });

    expect(created.status).toBe(201);
    expect(created.body.nombre).toBe('Coca Cola');

    const list = await request(app).get('/api/products').set('Authorization', `Bearer ${token}`);
    expect(list.status).toBe(200);
    expect(list.body.length).toBe(1);

    const updated = await request(app)
      .put(`/api/products/${created.body._id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ stock: 8 });

    expect(updated.status).toBe(200);
    expect(updated.body.stock).toBe(8);

    const del = await request(app)
      .delete(`/api/products/${created.body._id}`)
      .set('Authorization', `Bearer ${token}`);

    expect(del.status).toBe(200);
    expect(del.body.message).toMatch(/eliminado/i);
  });
});
