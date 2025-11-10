import request from 'supertest';
import express from 'express';
import authRoutes from '../src/routes/auth.js';

const app = express();
app.use(express.json());
app.use('/api/v1/auth', authRoutes);

describe('Auth routes', () => {
  test('POST /login returns token', async () => {
    const res = await request(app).post('/api/v1/auth/login').send({ username: 'u', password: 'p' });
    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });
});
