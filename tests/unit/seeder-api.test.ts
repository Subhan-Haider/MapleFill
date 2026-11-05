import { describe, it, expect } from 'vitest';
import { generateRelationalSeedData, formatAsSQL, formatAsMongoDB } from '@maplefill/database-seeder';
import { buildPresetApiResponse, generateCustomRecord } from '@maplefill/api-builder';

describe('Database Seeder & API Response Generator', () => {
  it('generates consistent relational database seed data with foreign keys', () => {
    const data = generateRelationalSeedData({
      customerCount: 10,
      productCount: 15,
      orderCount: 20,
      dialect: 'postgres',
    });

    expect(data.customers.length).toBe(10);
    expect(data.products.length).toBe(15);
    expect(data.orders.length).toBe(20);
    expect(data.orderItems.length).toBeGreaterThanOrEqual(20);

    // Verify foreign key integrity
    const customerIds = new Set(data.customers.map((c) => c.id));
    const productIds = new Set(data.products.map((p) => p.id));
    const orderIds = new Set(data.orders.map((o) => o.id));

    for (const order of data.orders) {
      expect(customerIds.has(order.customer_id)).toBe(true);
    }

    for (const item of data.orderItems) {
      expect(orderIds.has(item.order_id)).toBe(true);
      expect(productIds.has(item.product_id)).toBe(true);
    }

    const sql = formatAsSQL(data, 'postgres');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS customers');
    expect(sql).toContain('INSERT INTO customers');

    const mongo = formatAsMongoDB(data);
    const parsedMongo = JSON.parse(mongo);
    expect(parsedMongo.length).toBe(20);
    expect(parsedMongo[0].items.length).toBeGreaterThanOrEqual(1);
  });

  it('builds fake API responses and custom schemas', () => {
    const userRes = buildPresetApiResponse('get_users', 3);
    expect(userRes.statusCode).toBe(200);
    expect(userRes.headers['Content-Type']).toBe('application/json');
    expect((userRes.body as any).data.length).toBe(3);

    const orderRes = buildPresetApiResponse('get_orders', 4);
    expect(orderRes.statusCode).toBe(200);
    expect((orderRes.body as any).orders.length).toBe(4);

    const customRec = generateCustomRecord([
      { name: 'id', type: 'uuid' },
      { name: 'email', type: 'email' },
      { name: 'address', type: 'canadian_address' },
      { name: 'score', type: 'number', min: 10, max: 50 },
    ]);

    expect(customRec.id).toBeDefined();
    expect(typeof customRec.email).toBe('string');
    expect((customRec.email as string)).toContain('@');
    expect(typeof customRec.score).toBe('number');
    expect((customRec.score as number)).toBeGreaterThanOrEqual(10);
    expect((customRec.score as number)).toBeLessThanOrEqual(50);
  });
});

