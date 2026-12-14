import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import { requestLoggerMiddleware } from './middlewares/logger.middleware.js';
import { globalErrorHandler } from './middlewares/error.middleware.js';
import systemRouter from './routes/system.routes.js';
import itemsRouter from './routes/items.routes.js';
import { AppError } from './types/item.types.js';

const app = express();
const PORT = 3000;
const publicDir = path.join(process.cwd(), 'public');

// [1] Static files (at / and /static)
app.use(express.static(publicDir));
app.use('/static', express.static(publicDir));

// [2] Logger
app.use(requestLoggerMiddleware);

// [3] JSON body parser
app.use(express.json());

// [4] Routers
app.use('/api/v1/system', systemRouter);
app.use('/api/v1/items', itemsRouter);

// [5] 404 handler
app.use((req: Request, res: Response, next: NextFunction) => {
  next(new AppError(`Route ${req.method} ${req.originalUrl} not found`, 404));
});

// [6] Global error handler (must be last)
app.use(globalErrorHandler);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});