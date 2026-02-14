const request = require('supertest');
const app = require('../src/app');

describe('Auth', () => {
  test('register -> 201', async () => {
    const r = await request(app).post('/api/auth/register').send({ username: 'axel', password: '123456' });
    expect(r.status).toBe(201);
    expect(r.body.user.username).toBe('axel');
  });

  test('login -> token', async () => {
    await request(app).post('/api/auth/register').send({ username: 'axel', password: '123456' });
    const r = await request(app).post('/api/auth/login').send({ username: 'axel', password: '123456' });
    expect(r.status).toBe(200);
    expect(r.body.token).toBeDefined();
  });
});
