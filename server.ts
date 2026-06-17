import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

console.log('Environment Diagnostics:');
console.log('SQL_HOST:', process.env.SQL_HOST ? 'Present' : 'Missing');
console.log('SQL_DB_NAME:', process.env.SQL_DB_NAME ? 'Present' : 'Missing');
console.log('SQL_USER:', process.env.SQL_USER ? 'Present' : 'Missing');
console.log('SQL_ADMIN_USER:', process.env.SQL_ADMIN_USER ? 'Present' : 'Missing');
console.log('NODE_ENV:', process.env.NODE_ENV);

process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('[UNHANDLED REJECTION]', reason);
});

import { createServer as createViteServer } from 'vite';
import { db } from './src/db/index.ts';
import { products as dbProducts, categories as dbCategories, reviews as dbReviews, orders as dbOrders, activityLogs as dbActivityLogs } from './src/db/schema.ts';
import { products as mockProducts, categories as mockCategories } from './src/data/mockData.ts';
import { requireAuth, AuthRequest } from './src/middleware/auth.ts';
import { eq, desc } from 'drizzle-orm';

// Local Memory Database fallback (to prevent crashes on localhost when Postgres is not available)
const memoryDb = {
  products: [...mockProducts],
  categories: [...mockCategories],
  reviews: [] as any[],
  orders: [] as any[],
  activityLogs: [] as any[]
};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Seed on startup if the database is empty and SQL is configured
  try {
    if (process.env.SQL_HOST) {
      const existingProducts = await db.select().from(dbProducts);
      if (existingProducts.length === 0) {
        console.log('Seeding categories and products into Cloud SQL...');
        for (const cat of mockCategories) {
          await db.insert(dbCategories).values(cat).onConflictDoNothing();
        }
        for (const prod of mockProducts) {
          await db.insert(dbProducts).values({
            id: prod.id,
            name: prod.name,
            description: prod.description,
            price: prod.price,
            originalPrice: prod.originalPrice || null,
            image: prod.image,
            category: prod.category,
            isFlashSale: prod.isFlashSale || false,
            specs: prod.specs || null,
            rating: prod.rating || 0,
            reviews: prod.reviews || 0,
          }).onConflictDoNothing();
        }
        console.log('SQL Database Seeded Successfully!');
      }
    } else {
      console.log('SQL_HOST is not configured. Node-Vite server is running in Local Memory Fallback Mode.');
    }
  } catch (error) {
    console.warn('Could not connect to PostgreSQL. Using local memory-fallback mode instead.');
  }

  // API Routes
  // GET categories
  app.get('/api/categories', async (req, res) => {
    try {
      const result = await db.select().from(dbCategories);
      res.json(result);
    } catch (error: any) {
      console.warn('Postgres categories failed, using memory fallback');
      res.json(memoryDb.categories);
    }
  });

  // GET products
  app.get('/api/products', async (req, res) => {
    try {
      const result = await db.select().from(dbProducts);
      res.json(result);
    } catch (error: any) {
      console.warn('Postgres products failed, using memory fallback');
      res.json(memoryDb.products);
    }
  });

  // POST create/update product (Admin)
  app.post('/api/products', async (req, res) => {
    try {
      const prod = req.body;
      const result = await db.insert(dbProducts)
        .values({
          id: prod.id,
          name: prod.name,
          description: prod.description,
          price: prod.price,
          originalPrice: prod.originalPrice || null,
          image: prod.image,
          category: prod.category,
          isFlashSale: prod.isFlashSale || false,
          specs: prod.specs || null,
          rating: prod.rating || 0,
          reviews: prod.reviews || 0,
        })
        .onConflictDoUpdate({
          target: dbProducts.id,
          set: {
            name: prod.name,
            description: prod.description,
            price: prod.price,
            originalPrice: prod.originalPrice || null,
            image: prod.image,
            category: prod.category,
            isFlashSale: prod.isFlashSale || false,
            specs: prod.specs || null,
          }
        })
        .returning();
      res.json(result[0]);
    } catch (error: any) {
      console.warn('Postgres POST products failed, using memory fallback');
      const prod = req.body;
      const idx = memoryDb.products.findIndex(p => p.id === prod.id);
      const item = {
        id: prod.id,
        name: prod.name,
        description: prod.description || '',
        price: prod.price,
        originalPrice: prod.originalPrice || null,
        image: prod.image,
        category: prod.category,
        isFlashSale: prod.isFlashSale || false,
        specs: prod.specs || null,
        rating: prod.rating || 0,
        reviews: prod.reviews || 0,
      };
      if (idx >= 0) {
        memoryDb.products[idx] = item;
      } else {
        memoryDb.products.push(item);
      }
      res.json(item);
    }
  });

  // DELETE product (Admin)
  app.delete('/api/products/:id', async (req, res) => {
    try {
      await db.delete(dbProducts).where(eq(dbProducts.id, req.params.id));
      res.json({ success: true });
    } catch (error: any) {
      console.warn('Postgres DELETE product failed, using memory fallback');
      memoryDb.products = memoryDb.products.filter(p => p.id !== req.params.id);
      res.json({ success: true });
    }
  });

  // GET reviews
  app.get('/api/reviews', async (req, res) => {
    try {
      const { productId } = req.query;
      let result;
      if (productId) {
        result = await db.select().from(dbReviews).where(eq(dbReviews.productId, String(productId))).orderBy(desc(dbReviews.createdAt));
      } else {
        result = await db.select().from(dbReviews).orderBy(desc(dbReviews.createdAt));
      }
      res.json(result);
    } catch (error: any) {
      console.warn('Postgres GET reviews failed, using memory fallback');
      const { productId } = req.query;
      let result = [...memoryDb.reviews];
      if (productId) {
        result = result.filter(r => r.productId === String(productId));
      }
      res.json(result.reverse());
    }
  });

  // POST review
  app.post('/api/reviews', async (req, res) => {
    try {
      const { productId, rating, comment, userName, userId } = req.body;
      
      const newReviewId = `rev-${Date.now()}`;
      const result = await db.insert(dbReviews).values({
        id: newReviewId,
        productId,
        rating,
        comment,
        userName: userName || 'Anonymous Contributor',
        userId: userId || 'guest-user',
      }).returning();

      // Update product rating and reviews count
      const allProdReviews = await db.select().from(dbReviews).where(eq(dbReviews.productId, productId));
      if (allProdReviews.length > 0) {
        const avgRating = allProdReviews.reduce((acc, curr) => acc + curr.rating, 0) / allProdReviews.length;
        await db.update(dbProducts)
          .set({
            rating: Number(avgRating.toFixed(1)),
            reviews: allProdReviews.length,
          })
          .where(eq(dbProducts.id, productId));
      }

      res.json(result[0]);
    } catch (error: any) {
      console.warn('Postgres POST review failed, using memory fallback');
      const { productId, rating, comment, userName, userId } = req.body;
      const review = {
        id: `rev-${Date.now()}`,
        productId,
        rating,
        comment,
        userName: userName || 'Anonymous Contributor',
        userId: userId || 'guest-user',
        createdAt: new Date().toISOString()
      };
      memoryDb.reviews.push(review);
      
      // Update local product rating
      const pIdx = memoryDb.products.findIndex(p => p.id === productId);
      if (pIdx >= 0) {
        const matchingReviews = memoryDb.reviews.filter(r => r.productId === productId);
        const avg = matchingReviews.reduce((acc, r) => acc + r.rating, 0) / matchingReviews.length;
        memoryDb.products[pIdx].rating = Number(avg.toFixed(1));
        memoryDb.products[pIdx].reviews = matchingReviews.length;
      }
      res.json(review);
    }
  });

  // GET orders for user (secured)
  app.get('/api/orders', requireAuth, async (req: AuthRequest, res) => {
    try {
      const userId = req.user!.uid;
      const result = await db.select().from(dbOrders).where(eq(dbOrders.userId, userId)).orderBy(desc(dbOrders.createdAt));
      res.json(result);
    } catch (error: any) {
      console.warn('Postgres GET orders failed, using memory fallback');
      const userId = req.user?.uid || 'guest-user';
      const userOrders = memoryDb.orders.filter(o => o.userId === userId);
      res.json(userOrders.reverse());
    }
  });

  // GET all orders (Admin)
  app.get('/api/orders/all', async (req, res) => {
    try {
      const result = await db.select().from(dbOrders).orderBy(desc(dbOrders.createdAt));
      res.json(result);
    } catch (error: any) {
      console.warn('Postgres GET orders all failed, using memory fallback');
      res.json([...memoryDb.orders].reverse());
    }
  });

  // PATCH update order status
  app.patch('/api/orders/:id/status', async (req, res) => {
    try {
      const { status } = req.body;
      const result = await db.update(dbOrders)
        .set({ status })
        .where(eq(dbOrders.id, req.params.id))
        .returning();
      res.json(result[0]);
    } catch (error: any) {
      console.warn('Postgres PATCH order status failed, using memory fallback');
      const { status } = req.body;
      const oIdx = memoryDb.orders.findIndex(o => o.id === req.params.id);
      if (oIdx >= 0) {
        memoryDb.orders[oIdx].status = status;
        res.json(memoryDb.orders[oIdx]);
      } else {
        res.status(404).json({ error: 'Order not found' });
      }
    }
  });

  // POST create/update category
  app.post('/api/categories', async (req, res) => {
    try {
      const { id, name, image } = req.body;
      const result = await db.insert(dbCategories)
        .values({ id, name, image })
        .onConflictDoUpdate({
          target: dbCategories.id,
          set: { name, image }
        })
        .returning();
      res.json(result[0]);
    } catch (error: any) {
      console.warn('Postgres POST category failed, using memory fallback');
      const { id, name, image } = req.body;
      const cIdx = memoryDb.categories.findIndex(c => c.id === id);
      const cat = { id, name, image };
      if (cIdx >= 0) {
        memoryDb.categories[cIdx] = cat;
      } else {
        memoryDb.categories.push(cat);
      }
      res.json(cat);
    }
  });

  // DELETE category
  app.delete('/api/categories/:id', async (req, res) => {
    try {
      await db.delete(dbCategories).where(eq(dbCategories.id, req.params.id));
      res.json({ success: true });
    } catch (error: any) {
      console.warn('Postgres DELETE category failed, using memory fallback');
      memoryDb.categories = memoryDb.categories.filter(c => c.id !== req.params.id);
      res.json({ success: true });
    }
  });

  // POST create order (secured)
  app.post('/api/orders', requireAuth, async (req: AuthRequest, res) => {
    try {
      const userId = req.user!.uid;
      const { id, total, status, items, shippingAddress } = req.body;
      const result = await db.insert(dbOrders).values({
        id: id || `ORD-${Date.now()}`,
        userId,
        total,
        status: status || 'Pending',
        items,
        shippingAddress,
      }).returning();
      res.json(result[0]);
    } catch (error: any) {
      console.warn('Postgres POST order failed, using memory fallback');
      const userId = req.user?.uid || 'guest-user';
      const { id, total, status, items, shippingAddress } = req.body;
      const order = {
        id: id || `ORD-${Date.now()}`,
        userId,
        total,
        status: status || 'Pending',
        items,
        shippingAddress,
        createdAt: new Date().toISOString()
      };
      memoryDb.orders.push(order);
      res.json(order);
    }
  });

  // GET activity-logs (admin)
  app.get('/api/activity-logs', async (req, res) => {
    try {
      const result = await db.select().from(dbActivityLogs).orderBy(desc(dbActivityLogs.createdAt));
      res.json(result);
    } catch (error: any) {
      console.warn('Postgres GET activity-logs failed, using memory fallback');
      res.json([...memoryDb.activityLogs].reverse());
    }
  });

  // POST activity-log
  app.post('/api/activity-logs', async (req, res) => {
    try {
      const { action, details, userId, userName } = req.body;
      const result = await db.insert(dbActivityLogs).values({
        action,
        details,
        userId,
        userName,
      }).returning();
      res.json(result[0]);
    } catch (error: any) {
      console.warn('Postgres POST activity-log failed, using memory fallback');
      const { action, details, userId, userName } = req.body;
      const log = {
        id: `act-${Date.now()}`,
        action,
        details,
        userId: userId || 'guest-user',
        userName: userName || 'Anonymous Operator',
        createdAt: new Date().toISOString()
      };
      memoryDb.activityLogs.push(log);
      res.json(log);
    }
  });

  // Vite integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
