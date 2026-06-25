import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

// Get all stores with ratings
router.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const stores = await prisma.store.findMany({
      include: {
        ratings: true
      }
    });

    const formattedStores = stores.map(store => {
      let overallRating = 0;
      let userRating = null;

      if (store.ratings.length > 0) {
        overallRating = store.ratings.reduce((acc, curr) => acc + curr.score, 0) / store.ratings.length;
      }

      if (req.user) {
        const uRating = store.ratings.find(r => r.userId === req.user.id);
        if (uRating) userRating = uRating.score;
      }

      return {
        id: store.id,
        name: store.name,
        address: store.address,
        overallRating,
        userRating
      };
    });

    res.json(formattedStores);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Submit or modify rating
router.post('/:id/ratings', authenticate, async (req: AuthRequest, res: Response) => {
  const storeId = req.params.id as string;
  const { score } = req.body;
  const userId = req.user.id;

  if (score < 1 || score > 5) {
    return res.status(400).json({ error: 'Rating must be between 1 and 5' });
  }

  try {
    const existing = await prisma.rating.findUnique({
      where: {
        userId_storeId: {
          userId,
          storeId
        }
      }
    });

    if (existing) {
      await prisma.rating.update({
        where: { id: existing.id },
        data: { score }
      });
    } else {
      await prisma.rating.create({
        data: {
          score,
          userId,
          storeId
        }
      });
    }
    res.json({ message: 'Rating submitted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
