import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { app } from '../src/app.js';

describe('Przykładowe testy boilerplate (/api/health)', () => {
  it('GET /api/health zwraca status 200 i strukturę odpowiedzi', async () => {
    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.service).toBe('moocking-backend');
  });

  it('POST /api/health/echo odrzuca niepoprawne dane (400)', async () => {
    const res = await request(app).post('/api/health/echo').send({ message: '' });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Validation failed');
  });

  it('POST /api/health/echo zwraca echo dla poprawnych danych (200)', async () => {
    const res = await request(app)
      .post('/api/health/echo')
      .send({ message: 'Cześć moocking.com' });

    expect(res.status).toBe(200);
    expect(res.body.echo).toBe('Cześć moocking.com');
  });
});
