import { generateCanadianIdentity } from '@maplefill/generator';

export type DatabaseDialect = 'postgres' | 'mysql' | 'sqlite' | 'mongodb';

export interface RelationalSeedOptions {
  customerCount: number;
  productCount: number;
  orderCount: number;
  dialect: DatabaseDialect;
}

export interface CustomerRow {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  city: string;
  province_code: string;
  postal_code: string;
  created_at: string;
}

export interface ProductRow {
  id: string;
  sku: string;
  title: string;
  price: number;
  category: string;
}

export interface OrderRow {
  id: string;
  customer_id: string;
  order_date: string;
  total_amount: number;
  status: string;
}

export interface OrderItemRow {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
}

export interface RelationalDataset {
  customers: CustomerRow[];
  products: ProductRow[];
  orders: OrderRow[];
  orderItems: OrderItemRow[];
}

export function generateRelationalSeedData(options: RelationalSeedOptions): RelationalDataset {
  const { customerCount, productCount, orderCount } = options;

  // 1. Generate Customers
  const customers: CustomerRow[] = [];
  for (let i = 1; i <= customerCount; i++) {
    const ident = generateCanadianIdentity();
    customers.push({
      id: `cust_${i}`,
      first_name: ident.firstName,
      last_name: ident.lastName,
      email: ident.email,
      phone: ident.phoneFormatted,
      city: ident.address.city,
      province_code: ident.address.provinceCode,
      postal_code: ident.address.postalCode,
      created_at: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString().split('T')[0],
    });
  }

  // 2. Generate Products
  const products: ProductRow[] = [];
  const categories = ['Electronics', 'Home Goods', 'Winter Apparel', 'Sports', 'Food'];
  for (let i = 1; i <= productCount; i++) {
    products.push({
      id: `prod_${i}`,
      sku: `SKU-CAN-${10000 + i}`,
      title: `Canadian Product ${i}`,
      price: Number((9.99 + (i % 20) * 8.5).toFixed(2)),
      category: categories[i % categories.length],
    });
  }

  // 3. Generate Orders & Order Items
  const orders: OrderRow[] = [];
  const orderItems: OrderItemRow[] = [];

  for (let i = 1; i <= orderCount; i++) {
    const orderId = `ord_${i}`;
    const randomCustomer = customers[Math.floor(Math.random() * customers.length)];
    const itemsInOrder = Math.floor(1 + Math.random() * 3);
    let orderTotal = 0;

    for (let j = 1; j <= itemsInOrder; j++) {
      const randomProduct = products[Math.floor(Math.random() * products.length)];
      const qty = Math.floor(1 + Math.random() * 3);
      orderTotal += randomProduct.price * qty;

      orderItems.push({
        id: `item_${i}_${j}`,
        order_id: orderId,
        product_id: randomProduct.id,
        quantity: qty,
        unit_price: randomProduct.price,
      });
    }

    orders.push({
      id: orderId,
      customer_id: randomCustomer.id,
      order_date: new Date(Date.now() - Math.floor(Math.random() * 5000000000)).toISOString().split('T')[0],
      total_amount: Number(orderTotal.toFixed(2)),
      status: ['completed', 'shipped', 'processing'][i % 3],
    });
  }

  return { customers, products, orders, orderItems };
}

export function formatAsSQL(dataset: RelationalDataset, dialect: 'postgres' | 'mysql' | 'sqlite'): string {
  const sanitize = (val: string | number) => {
    if (typeof val === 'number') return val.toString();
    return `'${String(val).replace(/'/g, "''")}'`;
  };

  const lines: string[] = [];
  lines.push(`-- MapleFill Relational Database Seed Generator`);
  lines.push(`-- Generated for dialect: ${dialect.toUpperCase()}`);
  lines.push(`-- Privacy note: All identities and records are fictional test data.`);
  lines.push('');

  // Tables DDL
  if (dialect === 'postgres') {
    lines.push(`CREATE TABLE IF NOT EXISTS customers (
  id VARCHAR(50) PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(50),
  city VARCHAR(100),
  province_code VARCHAR(10),
  postal_code VARCHAR(20),
  created_at DATE
);`);
    lines.push('');
    lines.push(`CREATE TABLE IF NOT EXISTS products (
  id VARCHAR(50) PRIMARY KEY,
  sku VARCHAR(50) NOT NULL,
  title VARCHAR(150) NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  category VARCHAR(50)
);`);
    lines.push('');
    lines.push(`CREATE TABLE IF NOT EXISTS orders (
  id VARCHAR(50) PRIMARY KEY,
  customer_id VARCHAR(50) REFERENCES customers(id),
  order_date DATE,
  total_amount NUMERIC(10, 2),
  status VARCHAR(50)
);`);
    lines.push('');
    lines.push(`CREATE TABLE IF NOT EXISTS order_items (
  id VARCHAR(50) PRIMARY KEY,
  order_id VARCHAR(50) REFERENCES orders(id),
  product_id VARCHAR(50) REFERENCES products(id),
  quantity INT NOT NULL,
  unit_price NUMERIC(10, 2) NOT NULL
);`);
    lines.push('');
  }

  // Customers Inserts
  lines.push(`-- Customers (${dataset.customers.length})`);
  dataset.customers.forEach((c) => {
    lines.push(`INSERT INTO customers (id, first_name, last_name, email, phone, city, province_code, postal_code, created_at) VALUES (${sanitize(c.id)}, ${sanitize(c.first_name)}, ${sanitize(c.last_name)}, ${sanitize(c.email)}, ${sanitize(c.phone)}, ${sanitize(c.city)}, ${sanitize(c.province_code)}, ${sanitize(c.postal_code)}, ${sanitize(c.created_at)});`);
  });
  lines.push('');

  // Products Inserts
  lines.push(`-- Products (${dataset.products.length})`);
  dataset.products.forEach((p) => {
    lines.push(`INSERT INTO products (id, sku, title, price, category) VALUES (${sanitize(p.id)}, ${sanitize(p.sku)}, ${sanitize(p.title)}, ${p.price}, ${sanitize(p.category)});`);
  });
  lines.push('');

  // Orders Inserts
  lines.push(`-- Orders (${dataset.orders.length})`);
  dataset.orders.forEach((o) => {
    lines.push(`INSERT INTO orders (id, customer_id, order_date, total_amount, status) VALUES (${sanitize(o.id)}, ${sanitize(o.customer_id)}, ${sanitize(o.order_date)}, ${o.total_amount}, ${sanitize(o.status)});`);
  });
  lines.push('');

  // Order Items Inserts
  lines.push(`-- Order Items (${dataset.orderItems.length})`);
  dataset.orderItems.forEach((oi) => {
    lines.push(`INSERT INTO order_items (id, order_id, product_id, quantity, unit_price) VALUES (${sanitize(oi.id)}, ${sanitize(oi.order_id)}, ${sanitize(oi.product_id)}, ${oi.quantity}, ${oi.unit_price});`);
  });

  return lines.join('\n');
}

export function formatAsMongoDB(dataset: RelationalDataset): string {
  // Generates JSON documents with embedded order items for MongoDB collections
  const mongoDocuments = dataset.orders.map((order) => {
    const customer = dataset.customers.find((c) => c.id === order.customer_id);
    const items = dataset.orderItems
      .filter((item) => item.order_id === order.id)
      .map((item) => {
        const prod = dataset.products.find((p) => p.id === item.product_id);
        return {
          productId: item.product_id,
          sku: prod?.sku,
          title: prod?.title,
          quantity: item.quantity,
          unitPrice: item.unit_price,
        };
      });

    return {
      _id: order.id,
      customer: customer ? {
        id: customer.id,
        name: `${customer.first_name} ${customer.last_name}`,
        email: customer.email,
        phone: customer.phone,
        location: {
          city: customer.city,
          province: customer.province_code,
          postalCode: customer.postal_code,
          country: 'Canada',
        },
      } : null,
      orderDate: order.order_date,
      totalAmount: order.total_amount,
      status: order.status,
      items,
    };
  });

  return JSON.stringify(mongoDocuments, null, 2);
}

