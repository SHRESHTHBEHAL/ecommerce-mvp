import { createMocks } from 'node-mocks-http';
import handler from '@/pages/api/products/index';

jest.mock('fs', () => ({
  promises: {
    readFile: jest.fn().mockResolvedValue(JSON.stringify([
      {
        id: '1',
        name: 'Test Product',
        slug: 'test-product',
        price: 99.99,
        description: 'Test description',
        image: 'test.jpg',
        category: 'Test',
        stock: 10,
        featured: false
      }
    ])),
    writeFile: jest.fn().mockResolvedValue(undefined),
  },
}));

describe('/api/products', () => {
  test('GET returns all products', async () => {
    const { req, res } = createMocks({
      method: 'GET',
    });

    await handler(req, res);

    expect(res._getStatusCode()).toBe(200);
    const data = JSON.parse(res._getData());
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
    expect(data[0]).toHaveProperty('id');
    expect(data[0]).toHaveProperty('name');
    expect(data[0]).toHaveProperty('price');
  });

  test('POST creates a new product with valid admin key', async () => {
    const { req, res } = createMocks({
      method: 'POST',
      headers: {
        'x-admin-key': 'changeme',
      },
      body: {
        name: 'New Product',
        slug: 'new-product',
        price: 49.99,
        description: 'New description',
        image: 'new.jpg',
        category: 'New',
      },
    });

    process.env.ADMIN_KEY = 'changeme';
    await handler(req, res);

    expect(res._getStatusCode()).toBe(201);
    const data = JSON.parse(res._getData());
    expect(data).toHaveProperty('id');
    expect(data.name).toBe('New Product');
  });

  test('POST returns 401 without admin key', async () => {
    const { req, res } = createMocks({
      method: 'POST',
      body: {
        name: 'New Product',
        slug: 'new-product',
        price: 49.99,
      },
    });

    await handler(req, res);

    expect(res._getStatusCode()).toBe(401);
    const data = JSON.parse(res._getData());
    expect(data).toHaveProperty('error');
  });
});
