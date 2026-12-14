import { Request, Response, NextFunction } from 'express';
import { AppError } from '../types/item.types.js';

// Must have exactly 4 parameters so Express treats it as an error handler
export function globalErrorHandler(err: Error, req: Request, res: Response, next: NextFunction): void {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const message = err instanceof AppError ? err.message : 'Internal Server Error';

  res.status(statusCode).json({
    status: 'error',
    statusCode,
    message,
    path: req.originalUrl,
    timestamp: new Date().toISOString()
  });
}