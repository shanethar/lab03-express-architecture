import { Router, Request, Response, NextFunction } from 'express';
import { AppError } from '../types/item.types.js';

const router = Router();

router.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    message: 'CampusHub server is running',
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString()
  });
});

router.get('/error-test', (req: Request, res: Response, next: NextFunction) => {
  next(new AppError('Demo server error', 500));
});

export default router;