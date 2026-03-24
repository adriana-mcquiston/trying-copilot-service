const request = require('supertest');
const app = require('../src/index');

describe('Items API', () => {
  test('GET /api/items returns array', async () => {
    const res = await request(app).get('/api/items');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('POST /api/items creates item', async () => {
    const payload = { name: 'test', value: 1 };
    const res = await request(app).post('/api/items').send(payload);
    expect(res.statusCode).toBe(201);
    expect(res.body).toEqual(payload);

    const listRes = await request(app).get('/api/items');
    expect(listRes.body).toEqual(expect.arrayContaining([payload]));
  });
});