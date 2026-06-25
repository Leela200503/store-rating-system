import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate, authorizeRole, AuthRequest } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

router.use(authenticate, authorizeRole(['STORE_OWNER']));

router.get('/dashboard', async (req: AuthRequest, res: Response) => {
  try {
    const stores = await prisma.store.findMany({
      where: { ownerId: req.user.id },
      include: {
        ratings: {
          include: {
            user: true
          }
        }
      }
    });

    if (stores.length === 0) {
      return res.json({ stores: [] });
    }

    const dashboardData = stores.map(store => {
      const avg = store.ratings.length ? store.ratings.reduce((acc, curr) => acc + curr.score, 0) / store.ratings.length : 0;
      const users = store.ratings.map(r => ({
        id: r.user.id,
        name: r.user.name,
        email: r.user.email,
        score: r.score
      }));
      return {
        storeId: store.id,
        storeName: store.name,
        averageRating: avg,
        ratings: users
      };
    });

    res.json(dashboardData);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
