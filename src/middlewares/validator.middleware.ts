import { Request, Response, NextFunction } from 'express';
import { AppError } from '../types/item.types.js';

export function requireStudentHeader(req: Request, res: Response, next: NextFunction): void {
  const studentId = req.header('x-student-id');

  if (!studentId || studentId.trim() === '') {
    next(new AppError("Missing required header 'x-student-id'.", 401));
    return;
  }
  next();
}

export function validateNewItem(req: Request, res: Response, next: NextFunction): void {
  const { name, price } = req.body ?? {};

  if (typeof name !== 'string' || name.trim().length < 2) {
    next(new AppError("Field 'name' must be a string with at least 2 characters.", 400));
    return;
  }
  if (typeof price !== 'number' || price <= 0) {
    next(new AppError("Field 'price' must be a number greater than 0.", 400));
    return;
  }
  next();
}