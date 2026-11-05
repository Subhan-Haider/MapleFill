import { generateCanadianIdentity, generateCanadianAddress, generateCanadianPhone, generateFictionalEmail } from '@maplefill/generator';
import { CanadianIdentity } from '@maplefill/shared';

export interface SchemaFieldDef {
  name: string;
  type:
    | 'string'
    | 'number'
    | 'boolean'
    | 'uuid'
    | 'date'
    | 'email'
    | 'phone'
    | 'name'
    | 'canadian_address'
    | 'company'
    | 'price'
    | 'status'
    | 'array';
  subType?: string;
  min?: number;
  max?: number;
}

export function generateCustomRecord(fields: SchemaFieldDef[]): Record<string, unknown> {
  const record: Record<string, unknown> = {};

  for (const field of fields) {
    switch (field.type) {
      case 'uuid':
        record[field.name] = 'mf_' + Math.random().toString(36).substring(2, 10);
        break;
      case 'string':
        record[field.name] = 'Sample ' + field.name;
        break;
      case 'number': {
        const min = field.min ?? 1;
        const max = field.max ?? 100;
        record[field.name] = Math.floor(min + Math.random() * (max - min + 1));
        break;
      }
      case 'price': {
        const min = field.min ?? 10;
        const max = field.max ?? 500;
        record[field.name] = Number((min + Math.random() * (max - min)).toFixed(2));
        break;
      }
      case 'boolean':
        record[field.name] = Math.random() > 0.5;
        break;
      case 'date': {
        const d = new Date();
        d.setDate(d.getDate() - Math.floor(Math.random() * 365));
        record[field.name] = d.toISOString().split('T')[0];
        break;
      }
      case 'email':
        record[field.name] = generateFictionalEmail();
        break;
      case 'phone':
        record[field.name] = generateCanadianPhone().formatted;
        break;
      case 'name': {
        const ident = generateCanadianIdentity();
        record[field.name] = ident.fullName;
        break;
      }
      case 'canadian_address':
        record[field.name] = generateCanadianAddress();
        break;
      case 'company': {
        const ident = generateCanadianIdentity();
        record[field.name] = ident.company;
        break;
      }
      case 'status': {
        const statuses = ['active', 'pending', 'completed', 'archived'];
        record[field.name] = statuses[Math.floor(Math.random() * statuses.length)];
        break;
      }
      default:
        record[field.name] = 'val';
    }
  }

  return record;
}

export interface PresetApiResponse {
  endpoint: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  statusCode: number;
  headers: Record<string, string>;
  body: unknown;
}

export function buildPresetApiResponse(presetKey: string, count: number = 5): PresetApiResponse {
  switch (presetKey) {
    case 'get_users': {
      const users: CanadianIdentity[] = [];
      for (let i = 0; i < count; i++) {
        users.push(generateCanadianIdentity());
      }
      return {
        endpoint: '/api/v1/users',
        method: 'GET',
        statusCode: 200,
        headers: {
          'Content-Type': 'application/json',
          'X-Total-Count': count.toString(),
          'X-Powered-By': 'MapleFill Mock Engine',
        },
        body: {
          status: 'success',
          page: 1,
          limit: count,
          total: count,
          data: users,
        },
      };
    }
    case 'get_products': {
      const products = Array.from({ length: count }).map((_, i) => ({
        id: `prod_${i + 101}`,
        sku: `MF-CAN-${1000 + i}`,
        name: ['Maple Wood Desk', 'Boreal Winter Jacket', 'Laurentian Wool Blanket', 'Pacific Salmon Jerky', 'Prairie Honey Jar', 'Rocky Mountain Backpack'][i % 6],
        category: ['Home & Living', 'Apparel', 'Textiles', 'Gourmet Food', 'Outdoor Gear'][i % 5],
        price: Number((29.99 + i * 15.5).toFixed(2)),
        currency: 'CAD',
        inStock: i % 4 !== 0,
        inventoryCount: 15 + i * 8,
        originProvince: ['ON', 'QC', 'BC', 'AB'][i % 4],
      }));
      return {
        endpoint: '/api/v1/products',
        method: 'GET',
        statusCode: 200,
        headers: {
          'Content-Type': 'application/json',
          'X-Total-Count': count.toString(),
        },
        body: {
          success: true,
          data: products,
        },
      };
    }
    case 'get_orders': {
      const orders = Array.from({ length: count }).map((_, i) => {
        const id = generateCanadianIdentity();
        return {
          orderId: `ord_can_${5000 + i}`,
          createdAt: new Date(Date.now() - i * 86400000).toISOString(),
          customer: {
            id: id.id,
            name: id.fullName,
            email: id.email,
          },
          shippingAddress: id.address,
          totalAmount: Number((89.5 + i * 42.1).toFixed(2)),
          currency: 'CAD',
          status: ['delivered', 'processing', 'shipped', 'completed'][i % 4],
          taxProvince: id.address.provinceCode,
        };
      });
      return {
        endpoint: '/api/v1/orders',
        method: 'GET',
        statusCode: 200,
        headers: {
          'Content-Type': 'application/json',
        },
        body: {
          orders,
          meta: { page: 1, pageSize: count },
        },
      };
    }
    case 'post_order': {
      const cust = generateCanadianIdentity();
      return {
        endpoint: '/api/v1/orders',
        method: 'POST',
        statusCode: 201,
        headers: {
          'Content-Type': 'application/json',
          Location: `/api/v1/orders/ord_can_9901`,
        },
        body: {
          success: true,
          message: 'Order created successfully (Fictional Test Simulation)',
          orderId: 'ord_can_9901',
          recipient: cust.fullName,
          destinationCity: cust.address.city,
          estimatedDeliveryDays: 3,
        },
      };
    }
    case 'get_transactions': {
      const txs = Array.from({ length: count }).map((_, i) => ({
        transactionId: `tx_${Math.random().toString(36).slice(2, 10)}`,
        amount: Number((12.5 + i * 33.25).toFixed(2)),
        currency: 'CAD',
        type: i % 2 === 0 ? 'debit' : 'credit',
        merchant: ['Tim Hortons #412', 'Canadian Tire', 'Metro Grocery', 'Shoppers Drug Mart', 'VIA Rail Canada'][i % 5],
        date: new Date(Date.now() - i * 3600000 * 5).toISOString(),
        status: 'cleared',
      }));
      return {
        endpoint: '/api/v1/transactions',
        method: 'GET',
        statusCode: 200,
        headers: { 'Content-Type': 'application/json' },
        body: { transactions: txs },
      };
    }
    default:
      return {
        endpoint: '/api/v1/custom',
        method: 'GET',
        statusCode: 200,
        headers: { 'Content-Type': 'application/json' },
        body: { status: 'ok', timestamp: Date.now() },
      };
  }
}

