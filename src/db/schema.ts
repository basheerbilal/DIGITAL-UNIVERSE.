import { pgTable, text, integer, doublePrecision, boolean, jsonb, timestamp, serial } from 'drizzle-orm/pg-core';

export const categories = pgTable('categories', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  image: text('image').notNull(),
});

export const products = pgTable('products', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description').notNull(),
  price: doublePrecision('price').notNull(),
  originalPrice: doublePrecision('original_price'),
  image: text('image').notNull(),
  category: text('category').notNull(),
  isFlashSale: boolean('is_flash_sale').default(false),
  specs: jsonb('specs'),
  rating: doublePrecision('rating').default(0),
  reviews: integer('reviews').default(0),
});

export const reviews = pgTable('reviews', {
  id: text('id').primaryKey(),
  productId: text('product_id').notNull(),
  userId: text('user_id').notNull(),
  userName: text('user_name').notNull(),
  rating: integer('rating').notNull(),
  comment: text('comment').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const orders = pgTable('orders', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  total: doublePrecision('total').notNull(),
  status: text('status').notNull(), // 'Pending', 'Shipped', 'Delivered', 'Cancelled'
  items: jsonb('items').notNull(), // JSON array of order items
  shippingAddress: jsonb('shipping_address').notNull(), // JSON of Address
});

export const activityLogs = pgTable('activity_logs', {
  id: serial('id').primaryKey(),
  action: text('action').notNull(),
  details: text('details'),
  userId: text('user_id'),
  userName: text('user_name'),
  createdAt: timestamp('created_at').defaultNow(),
});
