import { Router, Request, Response, NextFunction } from 'express';
import { Item, NewItemBody, AppError } from '../types/item.types.js';
import { requireStudentHeader, validateNewItem } from '../middlewares/validator.middleware.js';

const router = Router();

const items: Item[] = [
  { id: 1, name: 'Wireless Mouse', price: 590 },
  { id: 2, name: 'USB-C Hub', price: 890 }
];
let nextId = 3;

// GET /api/v1/items
router.get('/', (req: Request, res: Response) => {
  res.status(200).json({ status: 'success', count: items.length, data: items });
});

// GET /api/v1/items/:id
router.get('/:id', (req: Request, res: Response, next: NextFunction) => {
  const id = Number(req.params.id);
  const item = items.find((i) => i.id === id);

  if (!item) {
    next(new AppError('Item not found', 404));
    return;
  }
  res.status(200).json({ status: 'success', data: item });
});

// POST /api/v1/items
router.post('/', requireStudentHeader, validateNewItem, (req: Request, res: Response) => {
  const body = req.body as NewItemBody;
  const newItem: Item = { id: nextId++, name: body.name.trim(), price: body.price };
  items.push(newItem);

  res.status(201).json({ status: 'success', message: 'Item created', data: newItem });
});

// DELETE /api/v1/items/:id
router.delete('/:id', requireStudentHeader, (req: Request, res: Response, next: NextFunction) => {
  const id = Number(req.params.id);
  const index = items.findIndex((i) => i.id === id);

  if (index === -1) {
    next(new AppError('Item not found', 404));
    return;
  }
  const [removed] = items.splice(index, 1);
  res.status(200).json({ status: 'success', message: 'Item deleted', data: removed });
});

export default router;