import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { authenticate, authorizeRole } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

router.use(authenticate, authorizeRole(['SYSTEM_ADMIN']));

router.get('/dashboard', async (req: Request, res: Response) => {
  try {
    const totalUsers = await prisma.user.count();
    const totalStores = await prisma.store.count();
    const totalRatings = await prisma.rating.count();
    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/users', async (req: Request, res: Response) => {
  const { name, email, address, password, role } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email, address, password: hashedPassword, role }
    });
    res.status(201).json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/users', async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      include: {
        stores: {
          include: {
            ratings: true
          }
        }
      }
    });
    
    const usersWithRatings = users.map(u => {
      let rating = null;
      if (u.role === 'STORE_OWNER' && u.stores.length > 0) {
        const storeRatings = u.stores[0].ratings;
        if (storeRatings.length > 0) {
          rating = storeRatings.reduce((acc, curr) => acc + curr.score, 0) / storeRatings.length;
        }
      }
      return {
        id: u.id,
        name: u.name,
        email: u.email,
        address: u.address,
        role: u.role,
        rating
      };
    });
    
    res.json(usersWithRatings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/stores', async (req: Request, res: Response) => {
  const { name, email, address, ownerId } = req.body;
  try {
    const store = await prisma.store.create({
      data: { name, email, address, ownerId }
    });
    res.status(201).json(store);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/stores', async (req: Request, res: Response) => {
  try {
    const stores = await prisma.store.findMany({
      include: {
        ratings: true
      }
    });
    const storesWithRating = stores.map(store => {
      const avg = store.ratings.length ? store.ratings.reduce((acc, curr) => acc + curr.score, 0) / store.ratings.length : 0;
      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        rating: avg
      };
    });
    res.json(storesWithRating);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
